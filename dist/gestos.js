function playTime(seconds, reduced) {
  return reduced || seconds >= 4 ? null : Math.max(0,seconds);
}
function pose(t) {
  function ramp(a,b) {
    const p=Math.min(1,Math.max(0,(t-a)/(b-a)));
    return p*p*(3-2*p);
  }
  const peak=(center,w)=>Math.exp(-(((t-center)/w)**2));
  const live=ramp(0,.35)*(1-ramp(2.98,3.55));
  const wave=live*(.5+.5*Math.sin(10*t-1.6));
  const snap=Math.max(peak(1.42,.09),peak(1.76,.09),peak(2.44,.09));
  return {live,wave,snap,eye:ramp(.28,.65)*(1-ramp(2.8,3.22)),wink:ramp(1.56,1.73)*(1-ramp(1.92,2.1)),blink:peak(.9,.073)+peak(2.58,.078)};
}
if(typeof module!=='undefined') module.exports={playTime,pose};
