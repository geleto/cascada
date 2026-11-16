import expect from 'expect.js';
import path, {posix} from '../src/browser/path.js';

describe('browser logical loader paths', function() {
  it('resolves relative includes without leaking parent segments', function() {
    expect(path.resolve('views/pages', '../shared/header.cat')).to.be('/views/shared/header.cat');
    expect(path.resolve('views', '/shared', './header.cat')).to.be('/shared/header.cat');
    expect(path.resolve('../../')).to.be('/');
    expect(posix.join('views/pages', '../../layout.cat')).to.be('layout.cat');
    expect(posix.join('../views', '../../layout.cat')).to.be('../../layout.cat');
  });

  it('preserves POSIX name and trailing-separator semantics', function() {
    expect(posix.dirname('views/pages/')).to.be('views');
    expect(posix.dirname('/header.cat')).to.be('/');
    expect(posix.dirname('header.cat')).to.be('.');
    expect(posix.join('views', '../')).to.be('./');
    expect(posix.join('views', 'a\\b.cat')).to.be('views/a\\b.cat');
    expect(posix.join('', '')).to.be('.');
  });
});
