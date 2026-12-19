// Board photos live in ./2027, one file per person named by slug (e.g. urwah-abbas.jpg).
// Any image extension works, so swapping in a new photo is just replacing the file.
const files = import.meta.glob<string>("./2027/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" });

export const TeamPhotos: Record<string, string> = Object.fromEntries(
    Object.entries(files).map(([path, url]) => [path.split("/").pop()!.replace(/\.\w+$/, ""), url])
);
