// The POSIX operations used by logical loader names. Browsers have no cwd;
// Loader.resolve uses the logical root, while WebLoader resolves actual URLs.
export const posix = {
  dirname(value) {
    let end = value.length - 1;
    while (end > 0 && value[end] === '/') end--;
    const index = value.lastIndexOf('/', end);
    return index === -1 ? '.' : index === 1 && value[0] === '/' ? '//' : value.slice(0, index) || '/';
  },

  join(...parts) {
    const value = parts.filter(Boolean).join('/');
    const absolute = value.startsWith('/');
    const segments = [];
    for (const segment of value.split('/')) {
      if (!segment || segment === '.') continue;
      if (segment === '..' && segments.length && segments[segments.length - 1] !== '..') segments.pop();
      else if (segment !== '..' || !absolute) segments.push(segment);
    }
    const result = (absolute ? '/' : '') + segments.join('/') || '.';
    return value.endsWith('/') && result !== '/' ? result + '/' : result;
  },

  resolve(...parts) {
    let value = '';
    for (let index = parts.length - 1; index >= 0; index--) {
      if (!parts[index]) continue;
      value = parts[index] + '/' + value;
      if (parts[index].startsWith('/')) break;
    }
    const result = posix.join('/', value);
    return result === '/' ? result : result.replace(/\/$/, '');
  }
};

export default posix;
