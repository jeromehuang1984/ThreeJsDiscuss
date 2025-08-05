export default `
precision mediump float;

varying vec2 v_tex_pos;

void main() {
    v_tex_pos = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`
