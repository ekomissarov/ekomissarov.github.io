importScripts('stats.js');
self.onmessage = ({data:{n,M}}) => {
  const values = GOFStats.calibrate(n,M,603113+n,done=>self.postMessage({done,M}));
  self.postMessage({done:M,M,values});
};
