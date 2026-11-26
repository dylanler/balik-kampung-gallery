p5.registerAddon(function workLifecycle(_p5, fn, lifecycles) {
  const seed = window.WORK_SEED;
  lifecycles.presetup = function () {
    if (seed != null) {
      this.randomSeed(seed);
      this.noiseSeed(seed);
    }
  };
  for (const name of ['text', 'textFont', 'loadFont']) {
    fn[name] = () => { throw Error('Text and fonts are not supported in paintings.'); };
  }
});