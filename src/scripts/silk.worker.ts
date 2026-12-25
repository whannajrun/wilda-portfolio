// Kain sutra cair (WebGL), berjalan di worker supaya halaman tidak pernah tertahan.
// Ganti suasana warnanya di "dreams".
type Tell = { cv?: OffscreenCanvas; w?: number; h?: number; go?: number; x?: number; y?: number; calm?: boolean; small?: boolean; hidden?: boolean };
let gl: WebGLRenderingContext, go = 0, tx = .3, ty = .1, W = 1, H = 1, calm = false, small = false, hidden = false, fresh = true, poke = () => {};
onmessage = ({ data: d }: MessageEvent<Tell>) => {
  if (d.w) { W = d.w; H = d.h!; fresh = true; } if (d.go !== undefined) go = d.go; if (d.x !== undefined) { tx = d.x; ty = d.y!; }
  if (d.hidden !== undefined) hidden = d.hidden; if (d.calm !== undefined) { calm = d.calm; small = d.small!; }
  if (d.cv) init(d.cv); else poke();
};
function init(cv: OffscreenCanvas) {
  const got = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }) as WebGLRenderingContext | null;
  if (!got) return; gl = got;
    const vs = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
    const fs = `precision highp float;
      uniform vec2 r,m;uniform float t,k;uniform vec3 A,B,C;
      vec2 fold(vec2 p){
        for(int i=1;i<5;i++){float f=float(i);
          p.x+=.62/f*sin(f*1.25*p.y+t*.32+f*1.7);
          p.y+=.55/f*cos(f*1.4*p.x-t*.25+f*2.3);}
        return p;}
      float h(vec2 p){vec2 q=fold(p);return sin(q.x*1.5+q.y*1.1)+.35*sin(q.y*3.1);}
      void main(){
        vec2 u=(gl_FragCoord.xy-.5*r)/min(r.x,r.y);
        vec2 d=u-m;float g=exp(-dot(d,d)*5.);
        vec2 p=u*1.25+d*g*.55+vec2(k*.6,k*1.4);
        float e=.012,a=h(p);
        vec3 n=normalize(vec3(a-h(p+vec2(e,0.)),a-h(p+vec2(0.,e)),e*2.1));
        vec2 q=fold(p);
        float w=.5+.5*sin(q.x*.8-q.y*.6+k*2.),z=.5+.5*sin(q.y*.9+q.x*.35+1.8);
        float ca=smoothstep(.1,.72,w),cc=smoothstep(.5,.97,z);
        // warna selalu lewat krim dulu, supaya tidak pernah keruh
        vec3 c=mix(B,A,ca*(1.-cc));c=mix(c,C,cc*(1.-ca*.55));
        vec3 l=normalize(vec3(-.45,.6,.62));
        float f=max(dot(n,l),0.),s=max(dot(n,normalize(l+vec3(0.,0.,1.))),0.);
        c=mix(mix(c,c*c,.42),c*1.015,smoothstep(.0,.9,f));c+=vec3(1.,.97,.95)*pow(s,14.)*.12+vec3(1.)*pow(s,90.)*.2;
        c=mix(c,vec3(1.,.985,.97),.12);
        c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)*.012;
        gl_FragColor=vec4(c,1.);}`;
    const P = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(P, s);
    }
    gl.linkProgram(P); gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(P, 'a'), 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(P, n);
    const [ur, um, ut, uk, uA, uB, uC] = ['r', 'm', 't', 'k', 'A', 'B', 'C'].map(U);
    // tiga warna per suasana, dari atas halaman ke bawah
    const dreams = [
      ['#f8c3c9', '#fff3ea', '#dfe9c4'], // blush, krim, sage
      ['#c3e0f2', '#fff1ee', '#f9cbd6'], // langit, krim, blush
      ['#dac6f4', '#fff0f3', '#c2e0f1'], // lilac, mutiara, langit
      ['#fdeec4', '#fff3ec', '#f8c4cf'], // butter, krim, rose
      ['#dbe9c6', '#fff8ea', '#dfcdf5'], // sage, krim, lilac
      ['#cbe3f4', '#fff2ee', '#f9ccd8'], // langit, mutiara, rose
    ].map((d) => d.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)));
    let mood = 0, mx = .3, my = .1, last = 0, clock = 20, busy = false;
    const place = () => go * (dreams.length - 1);
    const draw = () => {
      const i = Math.min(dreams.length - 2, Math.max(0, Math.floor(mood))), f = Math.min(1, Math.max(0, mood - i));
      [uA, uB, uC].forEach((u, n) => { const [x, y] = [dreams[i][n], dreams[i + 1][n]]; gl.uniform3f(u, x[0] + (y[0] - x[0]) * f, x[1] + (y[1] - x[1]) * f, x[2] + (y[2] - x[2]) * f); });
      gl.uniform2f(um, mx, my); gl.uniform1f(ut, clock); gl.uniform1f(uk, mood * .22); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const fit = () => { if (!fresh) return; fresh = false; cv.width = W; cv.height = H; gl.viewport(0, 0, W, H); gl.uniform2f(ur, W, H); };
    const loop = (now: number) => {
      busy = !hidden; if (busy) requestAnimationFrame(loop);
      if (now - last < (small ? 62 : 22)) return;
      clock += Math.min(now - last, 60) / 1000; last = now; fit();
      mx += (tx - mx) * .06; my += (ty - my) * .06; mood += (place() - mood) * .08; draw();
    };
    poke = () => { if (calm) { fit(); mood = place(); draw(); } else if (!busy && !hidden) { busy = true; requestAnimationFrame(loop); } };
    fit(); mood = place(); draw(); postMessage('ready'); poke();
}
