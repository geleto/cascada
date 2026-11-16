import expect from 'expect.js';
const {Loader} = typeof window !== 'undefined' ? window.nunjucks : await import('../src/index.js');

describe('public loader listeners', function() {
  it('preserves the emitter receiver, arguments and individual registrations', function() {
    const loader = new Loader();
    const calls = [];
    function listener(...args) { calls.push([this === loader, ...args]); }
    loader.on('load', listener).on('load', listener);
    expect(loader.emit('load', 'first')).to.be(true);
    loader.removeListener('load', listener);
    expect(loader.emit('load', 'second')).to.be(true);
    loader.off('load', listener);
    expect(loader.emit('load', 'third')).to.be(false);
    expect(calls).to.eql([[true, 'first'], [true, 'first'], [true, 'second']]);
  });

  it('fires once even when another listener emits recursively', function() {
    const loader = new Loader();
    const calls = [];
    loader.on('load', function(name) {
      if (name === 'outer') this.emit('load', 'inner');
    });
    loader.once('load', function(name) { calls.push([this === loader, name]); });
    loader.emit('load', 'outer');
    loader.emit('load', 'later');
    expect(calls).to.eql([[true, 'inner']]);
  });

  it('removes only the latest matching once listener and clears named events', function() {
    const loader = new Loader();
    let calls = 0;
    function listener() { calls++; }
    loader.once('load', listener).once('load', listener).removeListener('load', listener);
    loader.emit('load');
    loader.emit('load');
    expect(calls).to.be(1);
    loader.on('', listener).on('keep', listener).removeAllListeners('');
    expect(loader.emit('')).to.be(false);
    expect(loader.emit('keep')).to.be(true);
    loader.removeAllListeners();
    expect(loader.emit('keep')).to.be(false);
  });
});
