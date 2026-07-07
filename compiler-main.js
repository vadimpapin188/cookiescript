function compileCookieScript(cookieCode) {
    let lines = cookieCode.split('\n');
    let jsResult = [];

    for (let line of lines) {
        let trimmed = line.trim();

        if (!trimmed) {
            jsResult.push(line);
            continue;
        }

        let indent = line.match(/^\s*/)[0];

        if (trimmed.startsWith('bake ')) {
            trimmed = trimmed.replace('bake ', 'const ');
        }

        if (trimmed.startsWith('crunch ')) {
            trimmed = trimmed.replace('crunch ', 'async function ');
        }

        if (trimmed.includes('eat ')) {
            trimmed = trimmed.replace(/eat /g, 'await ');
        }

        let newLine = indent + trimmed;

        if (!trimmed.endsWith('{') && !trimmed.endsWith('}') && !trimmed.endsWith(';')) {
            newLine += ';';
        }

        jsResult.push(newLine);
    }

    return jsResult.join('\n');
}

const myCookieScriptCode = `
bake freshCookie = "chocolate"

crunch loadData() {
    let data = fetch('api/sweet')
    let json = eat data.json()
    console.log(json)
}
`;

console.log("Получился чистый JavaScript:");
console.log(compileCookieScript(myCookieScriptCode));
