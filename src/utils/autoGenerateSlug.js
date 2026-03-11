
const autoGenerateSlug = (name) =>
{
    const CategoryString = name.toString();

    let shortForm = CategoryString
        .replace(/[^a-zA-Z ]/g, "")
        .split(" ")
        .map(word => word[0])
        .join("")
        .toUpperCase()
    const code = shortForm.concat(Math.floor(100 + Math.random() * 900))
    return code;
}

export default autoGenerateSlug;