/**
 * Night sea behind the 404 plate: a small raymarched ocean, drawn below
 * display resolution. Returns a draw function, or null without WebGL.
 */
const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}";

const FRAGMENT = `
precision highp float;
uniform vec2 R; uniform float T;
const float A = 0.85;
const float BRIGHT = 2.0;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);
  return -1.0+2.0*mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float s=0.0,a=0.5;for(int i=0;i<5;i++){s+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=0.5;}return s;}
float wave(vec2 v,float ch){v+=0.9*noise(v*0.7);return pow((0.5+0.5*sin(v.x))*(0.5+0.5*sin(v.y*0.8+1.3)),ch);}
float sea(vec2 p,float oct){
  float f=0.16,a=1.05*A,ch=3.2,h=0.0;vec2 q=p;q.x*=0.75;mat2 m=mat2(1.6,1.2,-1.2,1.6);
  for(int i=0;i<6;i++){if(float(i)>=oct)break;h+=a*(wave((q+T*0.8)*f,ch)+wave((q-T*0.66)*f,ch));q=m*q;a*=0.28;ch=mix(ch,1.4,0.3);}
  return h-0.4;}
const vec3 HORIZON=vec3(0.075,0.088,0.1);
vec3 moon(){return normalize(vec3(-0.4,0.2,1.0));}
vec3 sky(vec3 rd){
  float y=max(rd.y,0.0);vec3 c=mix(HORIZON,vec3(0.018,0.024,0.032),pow(y,0.5));
  vec2 cp=rd.xz/(rd.y+0.12);float cl=fbm(cp*0.5+vec2(T*0.04,T*0.01));
  c+=vec3(0.018,0.021,0.026)*smoothstep(-0.3,0.7,cl)*(1.0-y);
  float mg=pow(max(dot(rd,moon()),0.0),10.0);
  return c+vec3(0.05,0.058,0.066)*mg*(0.5+0.5*smoothstep(-0.4,0.4,-cl));}
void main(){
  vec2 uv=(gl_FragCoord.xy-0.5*R)/R.y;
  vec3 ro=vec3(0.0,3.4,T*0.5),rd=normalize(vec3(uv.x,uv.y+0.1,1.5)),col;
  if(rd.y>=-0.0005){col=sky(rd);}else{
    float t=max(0.0,(ro.y-2.0*A)/(-rd.y));vec3 p=ro;bool hit=false;
    for(int i=0;i<80;i++){p=ro+rd*t;float d=p.y-sea(p.xz,3.0);if(d<0.004*t){hit=true;break;}t+=max(d*0.65,0.01+t*0.004);if(t>160.0)break;}
    if(!hit){col=HORIZON;}else{
      float e=0.02+t*0.0025,h0=sea(p.xz,5.0);
      vec3 n=normalize(vec3(h0-sea(p.xz+vec2(e,0),5.0),e,h0-sea(p.xz+vec2(0,e),5.0)));
      n.xz+=exp(-t*0.06)*0.09*vec2(noise(p.xz*9.0+T*4.0),noise(p.xz*9.0-T*4.3));n=normalize(n);
      vec3 r=reflect(rd,n);r.y=abs(r.y);
      float fr=pow(clamp(1.0-dot(n,-rd),0.0,1.0),4.0)*0.7+0.03;
      col=mix(vec3(0.006,0.014,0.018)+vec3(0.012,0.022,0.024)*clamp(p.y+0.3,0.0,1.5),sky(r),fr);
      col+=vec3(0.22,0.24,0.27)*pow(max(dot(r,moon()),0.0),80.0)*0.5;
      col+=vec3(0.06,0.068,0.075)*smoothstep(0.6,1.25,p.y+0.3*noise(p.xz*2.5+T*0.6));
      col+=vec3(0.018,0.021,0.024)*smoothstep(0.35,0.9,noise(vec2(p.x*0.5,p.z*2.6)+vec2(T*0.4,0)))*smoothstep(0.1,0.9,p.y+0.4);
      col=mix(col,HORIZON,1.0-exp(-t*0.016));}}
  col+=vec3(0.010,0.012,0.014)*(1.0-smoothstep(0.0,0.5,abs(uv.y+0.1)));
  vec2 q=gl_FragCoord.xy/R;col*=0.55+0.45*pow(16.0*q.x*q.y*(1.0-q.x)*(1.0-q.y),0.25);
  col+=(hash(gl_FragCoord.xy+fract(T)*100.0)-0.5)*0.012;
  gl_FragColor=vec4(col*BRIGHT,1.0);}`;

export interface Sea {
  draw: (time: number) => void;
  resize: (width: number, height: number, scale: number) => void;
  dispose: () => void;
}

export const createSea = (canvas: HTMLCanvasElement): Sea | null => {
  const gl = canvas.getContext("webgl", { antialias: false });
  const program = gl?.createProgram();
  if (!gl || !program) {
    return null;
  }
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    return null;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const resolution = gl.getUniformLocation(program, "R");
  const clock = gl.getUniformLocation(program, "T");

  return {
    draw: (time) => {
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform1f(clock, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    resize: (width, height, scale) => {
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    dispose: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
};
