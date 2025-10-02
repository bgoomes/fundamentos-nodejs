export function buildRoutePath(path) {
    const routeParametersRegex = /:([a-zA-Z]+)/g;

    const pathWithParams = path.replaceAll(routeParametersRegex, '([a-zA-Z0-9\-_]+)');
    
    const pathRegex = new RegExp(`^${pathWithParams}`)

    return pathRegex;
}