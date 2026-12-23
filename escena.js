// Edificio al atardecer: todas las ventanas con calor, una fresca.
function escena(cols=3,rows=3,cx=1,cy=1){
  const W=200,H=190,gx=36,gy=44,bx=90,by=250,bw=cols*W+(cols+1)*gx,bh=rows*(H+gy)+gy+60,VW=bw+180,VH=by+bh;
  let v='';
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const x=bx+gx+c*(W+gx),y=by+gy+r*(H+gy),cool=c===cx&&r===cy,k=(r*cols+c)%4;
    let d='';
    if(cool)d=`<rect width="${W}" height="${H}" fill="url(#frio)"/>
      <rect x="40" y="18" width="120" height="36" rx="7" fill="#fff"/><path d="M40 42h120v5a7 7 0 0 1-7 7H47a7 7 0 0 1-7-7z" fill="#cfe3ea"/><rect x="50" y="46" width="100" height="4" rx="2" fill="#5d8896"/><circle cx="149" cy="30" r="3" fill="#1d9bb8"/>
      <g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M64 66q-10 14 0 28"/><path d="M100 66q-10 18 0 36"/><path d="M136 66q-10 14 0 28"/></g>
      <path d="M0 150h200v40H0z" fill="#1c7d97"/><path d="M14 132q0-14 18-14h28q14 0 14 14v18H14z" fill="#fff"/><circle cx="56" cy="124" r="15" fill="#8a4a32"/><path d="M41 121q2-16 17-15 13 2 13 14-14-6-30 1z" fill="#2b0f12"/><path d="M62 150q4-24 40-24h98v24z" fill="#f4fbfd"/><path d="M62 150q4-14 40-14h98v14z" fill="#d3e8ee"/>`;
    else{
      d=`<rect width="${W}" height="${H}" fill="url(#calor)"/>`;
      if(k===0)d+=`<path d="M100 190v-58" stroke="#7d1f16" stroke-width="8"/><circle cx="100" cy="98" r="40" fill="#8f2618"/><g fill="#f9a24b"><ellipse cx="100" cy="78" rx="10" ry="18"/><ellipse cx="117" cy="108" rx="10" ry="18" transform="rotate(120 117 108)"/><ellipse cx="83" cy="108" rx="10" ry="18" transform="rotate(-120 83 108)"/></g><circle cx="100" cy="98" r="7" fill="#ffd9a0"/>`;
      if(k===1)d+=`<path d="M0 0h66q-6 90-30 190H0z" fill="#b8341d"/><path d="M200 0h-66q6 90 30 190h36z" fill="#9c2917"/>`;
      if(k===2)d+=`<path d="M52 190q0-62 48-62t48 62z" fill="#8f2618"/><circle cx="100" cy="98" r="27" fill="#7a3a26"/><path d="M73 94q2-28 28-27 26 1 26 26-26-10-54 1z" fill="#2b0f12"/><path d="M140 150l26-34" stroke="#7a3a26" stroke-width="13" stroke-linecap="round"/><path d="M150 112l12-46 40 22-32 36z" fill="#ffe0ad"/><path d="M84 116q-3 7 0 10 4-3 0-10z" fill="#fff"/>`;
      if(k===3)d+=`<path d="M0 0h200v84H0z" fill="#a52c18"/><g stroke="#84200f" stroke-width="3"><path d="M0 21h200M0 42h200M0 63h200"/></g>`;
    }
    v+=`<g transform="translate(${x} ${y})"><path d="M-8-8h${W+16}v${H+16}H-8z" fill="${cool?'#fff':'#6e1a14'}"/><svg width="${W}" height="${H}">${d}</svg><path d="M-16 ${H+8}h${W+32}v12H-16z" fill="${cool?'#dff1f6':'#8b2419'}"/>${cool?'':`<path d="M100 0v${H}" stroke="#6e1a14" stroke-width="5"/>`}</g>`;
  }
  return `<svg viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="xMidYMin slice" role="img" aria-label="Edificio al atardecer con todas las ventanas calurosas y una fresca con aire acondicionado">
  <defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f4511e"/><stop offset=".7" stop-color="#ffb347"/></linearGradient><linearGradient id="calor" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f77f2e"/><stop offset="1" stop-color="#e0431f"/></linearGradient><linearGradient id="frio" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fdcec"/><stop offset="1" stop-color="#3fb2cc"/></linearGradient></defs>
  <path d="M0 0h${VW}v${VH}H0z" fill="url(#cielo)"/><circle cx="${VW*.76}" cy="150" r="92" fill="#ffe08a"/>
  <path d="M0 330l90-120 60 50 110-150 90 110 70-60 130 130 90-80 ${VW} 140v200H0z" fill="#e8662f"/><path d="M260 110l-38 52 34-10 22 22 30-14z" fill="#ffd9a8"/>
  <path d="M0 400l140-90 160 70 200-90 ${VW} 90v200H0z" fill="#cc4422"/>
  <path d="M${bx} ${by}h${bw}v${bh}H${bx}z" fill="#a83220"/><path d="M${bx+bw-46} ${by}h46v${bh}h-46z" fill="#8b2419"/><path d="M${bx-14} ${by-18}h${bw+28}v22H${bx-14}z" fill="#c64a2c"/>${v}</svg>`;
}
