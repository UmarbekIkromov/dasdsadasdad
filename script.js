let array = []
let key = ``
let value = ``
while (true) {
    let text = prompt(`Komandani kiriting`)
    if (text === null || text === `stop`) {
        break
    } else {
        [key, value] = text.split(`,`)

    }
    if (key === `add`) {
        array.push(value)
    } else if (key === `del`) {
        let i = array.indexOf(value)
        if (i !== -1) {
            array.splice(i, 1)
        }
    }
}
console.log(array)