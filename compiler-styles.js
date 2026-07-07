function compileCookieStyles(cookieCode) {
    const dictionary = {
        'bg-color': 'background-color',
        'w': 'width',
        'h': 'height',
        'mar': 'margin',
        'pad': 'padding',
        'f-size': 'font-size',
        'f-weight': 'font-weight',
        'txt-align': 'text-align',
        'anim': 'transition',
        'radius': 'border-radius'
    };

    let lines = cookieCode.split('\n');
    let cssResult = [];

    for (let line of lines) {
        let trimmed = line.trim();

        if (!trimmed || trimmed === '{' || trimmed === '}') {
            cssResult.push(line);
            continue;
        }

        if (trimmed.includes(':')) {
            let [property, value] = trimmed.split(':');
            property = property.trim();
            value = value.trim();

            if (dictionary[property]) {
                property = dictionary[property];
            }

            let indent = line.match(/^\s*/)[0];
            
            cssResult.push(`${indent}${property}: ${value};`);
        } else {
            cssResult.push(line);
        }
    }

    return cssResult.join('\n');
}

const myCookieCode = `
.card {
    bg-color: #f4a460
    w: 300px
    h: 200px
    radius: 12px
}
`;

console.log("Получился чистый CSS:");
console.log(compileCookieStyles(myCookieCode));
