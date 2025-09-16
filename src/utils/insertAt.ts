export function insertAt<T>(xs: T[], index: number, value: T) {
    return xs.includes(value) ? xs: [...xs.slice(0, index), value, ...xs.slice(index)]
}
