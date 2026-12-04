export function debounce(callback, delay = 300) {
    let res = null;
    return function(arg) {
        clearTimeout(res);
        res = setTimeout(() => callback(arg), delay) }
}