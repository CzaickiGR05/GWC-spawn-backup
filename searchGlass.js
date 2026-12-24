export const frame='background:linear-gradient(130deg,#102539f7,#05101ef7 68%,#112135f7);border:1px solid #9bcdf044;box-shadow:0 20px 60px #010819aa,inset 0 2px #8de7ff;'
export const well='background:#050f1cbd;border-bottom:2px solid #79dfff;'
export const typeface='background:transparent;border:none;outline:none;color:white;caret-color:#88eeff;padding:0;'
export function lens(size){return spawn({style:`position:relative;width:${size}px;height:${size}px;border:2px solid #aaeaff;border-radius:50%;pointer-events:none;`,children:[spawn({style:'position:absolute;background:#aaeaff;bottom:-30%;right:-50%;width:70%;height:2px;transform:rotate(45deg);'})]})}
