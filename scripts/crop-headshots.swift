// Crops team headshots so every head sits in the same spot at the same size.
//
//   swift scripts/crop-headshots.swift <originals-folder> src/assets/images/Team/2027
//
// Uses macOS's built-in face detection (Vision). Each output is a 3:4 JPEG named
// after its input (urwah-abbas.webp -> urwah-abbas.jpg), which is what the Team page looks up.
import Foundation
import Vision
import ImageIO
import UniformTypeIdentifiers
import CoreVideo
import CoreImage

// Every crop puts the whole head (top of the hair down to the chin) at the same size
// and the same height, centred on the face. A photo too tight for that crop gets its
// missing edge filled with a blurred extension of its own background.
let headSize = 0.35     // head height (hair to chin) as a fraction of the output height
let headTopY = 0.16     // top of the hair, as a fraction of the output height from the top
let outW = 750, outH = 1000   // 3:4, matches .portrait aspect-ratio in team.css
let aspect = Double(outW) / Double(outH)

let args = CommandLine.arguments
guard args.count == 3 else { print("usage: crop-headshots <in-dir> <out-dir>"); exit(1) }
let inDir = URL(fileURLWithPath: args[1]), outDir = URL(fileURLWithPath: args[2])

struct Head { let file: URL; let img: CGImage; let W, H, cx, top, chin: Double }
var heads: [Head] = []

for file in try FileManager.default.contentsOfDirectory(at: inDir, includingPropertiesForKeys: nil).sorted(by: { $0.path < $1.path }) {
    guard let src = CGImageSourceCreateWithURL(file as CFURL, nil),
          let img = CGImageSourceCreateImageAtIndex(src, 0, nil) else { continue }
    let W = Double(img.width), H = Double(img.height)

    let faces = VNDetectFaceLandmarksRequest()
    let person = VNGeneratePersonSegmentationRequest()   // cut-out of the person, includes hair
    person.qualityLevel = .accurate
    try VNImageRequestHandler(cgImage: img).perform([faces, person])

    // Largest face wins, so people in the background are ignored.
    guard let face = faces.results?.max(by: { $0.boundingBox.height < $1.boundingBox.height }),
          let contour = face.landmarks?.faceContour?.pointsInImage(imageSize: CGSize(width: W, height: H)),
          let mask = person.results?.first?.pixelBuffer else {
        print("NO FACE  \(file.lastPathComponent)"); continue
    }
    // Vision uses a bottom-left origin; everything below is converted to top-left pixels.
    let chin = H - contour.map { Double($0.y) }.min()!
    let cx = face.boundingBox.midX

    // Top of the head: highest person pixel in a narrow band above the face centre.
    CVPixelBufferLockBaseAddress(mask, .readOnly)
    let mw = CVPixelBufferGetWidth(mask), mh = CVPixelBufferGetHeight(mask), rowBytes = CVPixelBufferGetBytesPerRow(mask)
    let px = CVPixelBufferGetBaseAddress(mask)!.assumingMemoryBound(to: UInt8.self)
    var topRow = mh
    for col in Int((cx - 0.05) * Double(mw))...Int((cx + 0.05) * Double(mw)) {
        for row in 0..<mh where px[row * rowBytes + col] > 128 { topRow = min(topRow, row); break }
    }
    CVPixelBufferUnlockBaseAddress(mask, .readOnly)

    heads.append(Head(file: file, img: img, W: W, H: H, cx: cx * W, top: Double(topRow) / Double(mh) * H, chin: chin))
}

// Report how far each photo can zoom out before it needs edge fill, tightest first.
func maxCropH(_ h: Head) -> Double {
    min(h.H, h.top / headTopY, (h.H - h.top) / (1 - headTopY), 2 * h.cx / aspect, 2 * (h.W - h.cx) / aspect)
}
for h in heads.sorted(by: { ($0.chin - $0.top) / maxCropH($0) > ($1.chin - $1.top) / maxCropH($1) }) {
    let limits = [("top", h.top / headTopY), ("bottom", (h.H - h.top) / (1 - headTopY)),
                  ("left", 2 * h.cx / aspect), ("right", 2 * (h.W - h.cx) / aspect), ("height", h.H)]
    let edge = limits.min(by: { $0.1 < $1.1 })!.0
    print(String(format: "  smallest head possible %4.1f%%  (limited by %@ edge)  %@", (h.chin - h.top) / maxCropH(h) * 100, edge, h.file.lastPathComponent))
}

// For photos too tight to crop: mirror the photo outward so the background texture carries
// on past the edge, blur that copy, and fade the real photo into it.
func extendEdges(_ photo: CIImage) -> CIImage {
    let p = photo.cropped(to: photo.extent.insetBy(dx: 10, dy: 10)) // drop any thin border
    let e = p.extent
    var tiles = p
    for i in -1...1 { for j in -1...1 where i != 0 || j != 0 {
        let tx = i == -1 ? 2 * e.minX : i == 1 ? 2 * e.maxX : 0
        let ty = j == -1 ? 2 * e.minY : j == 1 ? 2 * e.maxY : 0
        let flip = CGAffineTransform(scaleX: i == 0 ? 1 : -1, y: j == 0 ? 1 : -1)
            .concatenating(CGAffineTransform(translationX: tx, y: ty))
        tiles = p.transformed(by: flip).composited(over: tiles)
    }}
    let fill = tiles.clampedToExtent().applyingGaussianBlur(sigma: 18)
    let mask = CIImage(color: .white).cropped(to: e.insetBy(dx: 16, dy: 16))
        .composited(over: CIImage(color: .black)).applyingGaussianBlur(sigma: 8)
    return p.applyingFilter("CIBlendWithMask", parameters: [kCIInputBackgroundImageKey: fill, kCIInputMaskImageKey: mask])
}

// Crop everyone at the same scale.
let ci = CIContext()
for h in heads {
    let cropH = (h.chin - h.top) / headSize, cropW = cropH * aspect
    let x = h.cx - cropW / 2, y = h.top - cropH * headTopY
    let crop = CGRect(x: x, y: h.H - y - cropH, width: cropW, height: cropH)   // CoreImage is bottom-left
    let photo = CIImage(cgImage: h.img)
    var note = cropW < Double(outW) ? " upscaled from \(Int(cropW))px wide" : ""

    var frame = photo
    if !photo.extent.contains(crop) {
        frame = extendEdges(photo)
        note += " edge-filled"
    }
    let scaled = frame.cropped(to: crop)
        .transformed(by: CGAffineTransform(translationX: -crop.minX, y: -crop.minY))
        .transformed(by: CGAffineTransform(scaleX: Double(outW) / cropW, y: Double(outH) / cropH))
    guard let ctxImage = ci.createCGImage(scaled, from: CGRect(x: 0, y: 0, width: outW, height: outH)) else { continue }

    let out = outDir.appendingPathComponent(h.file.deletingPathExtension().lastPathComponent + ".jpg")
    let dest = CGImageDestinationCreateWithURL(out as CFURL, UTType.jpeg.identifier as CFString, 1, nil)!
    CGImageDestinationAddImage(dest, ctxImage, [kCGImageDestinationLossyCompressionQuality: 0.85] as CFDictionary)
    CGImageDestinationFinalize(dest)
    print("ok       \(out.lastPathComponent)\(note)")
}
