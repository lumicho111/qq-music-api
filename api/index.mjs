
import handleRequest from '../dist-esm/src/serverless/index.js';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-qq-session',
  'Access-Control-Expose-Headers': 'x-qq-session',
  'Access-Control-Max-Age': '86400'
};

export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: corsHeaders
      });
    }

    const url = new URL(request.url);
    const path = url.searchParams.get('__path');

    if (path !== null) {
      url.pathname = '/' + path;
      url.searchParams.delete('__path');
    }

    if (url.pathname === "/play-test" && request.method === "GET") {
      return new Response("<!doctype html><html lang=\"zh-CN\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>QQ 音乐 Vercel 诊断</title><style>body{font:16px system-ui;max-width:680px;margin:30px auto;padding:16px;color:#222}section{border:1px solid #ddd;border-radius:12px;padding:16px;margin:12px 0}button,input{font:inherit;padding:10px;margin:5px 0}button{background:#16754c;color:white;border:0;border-radius:7px}input{width:90%;box-sizing:border-box}pre{white-space:pre-wrap;background:#f1f5f3;padding:12px}audio{width:100%}img{max-width:240px}a{color:#16754c}</style><h1>Vercel 播放诊断</h1><section><h2>1. 登录</h2><button id=\"login\">QQ 扫码登录</button><button id=\"status\">检查登录状态</button><p id=\"state\"></p><img id=\"qr\" hidden alt=\"登录二维码\"></section><section><h2>2. 播放测试</h2><input id=\"mid\" value=\"001dxbD32WNtak\" placeholder=\"歌曲 MID\"><input id=\"media\" placeholder=\"媒体 MID（可选）\"><button id=\"play\">测试 Insomnia / 当前歌曲</button><audio id=\"audio\" controls preload=\"metadata\"></audio><p><a id=\"direct\" hidden target=\"_blank\" rel=\"noopener noreferrer\">在新标签打开音频</a></p><pre id=\"diag\">等待测试</pre></section><script>\nconst $=id=>document.getElementById(id);let generation=0,token='',stage='';\nasync function api(path){const r=await fetch(path,{credentials:'same-origin',cache:'no-store',headers:token?{'x-qq-session':token}:{}});let d;try{d=await r.json()}catch{throw Error('HTTP '+r.status+' 非 JSON')};return {r,d};}\n$('status').onclick=async()=>{try{const {r,d}=await api('/login/status');$('state').textContent='HTTP '+r.status+' · '+(d.data?.profile?'已登录':'未登录')}catch(e){$('state').textContent=e.message}};\n$('login').onclick=async()=>{const g=++generation;try{$('state').textContent='获取二维码…';const {d}=await api('/login/qr/key?channel=qq');const key=d.data?.unikey;if(!key)throw Error('二维码 key 获取失败 '+d.code);const img=await api('/login/qr/create?key='+encodeURIComponent(key));const src=img.d.data?.qrimg;if(typeof src!=='string')throw Error('二维码图像获取失败 '+img.d.code);$('qr').src=src.startsWith('data:image/')?src:'data:image/png;base64,'+src;$('qr').hidden=false;for(let i=0;i<50&&g===generation;i++){await new Promise(r=>setTimeout(r,3000));if(g!==generation)return;const {r,d}=await api('/login/qr/check?key='+encodeURIComponent(key));$('state').textContent='扫码状态 '+d.code;if(d.code===803){token=r.headers.get('x-qq-session')||'';if(!token&&typeof d.cookie==='string'){const m=d.cookie.match(/(?:^|;\\s*)qqmusic_session=([^;]+)/);token=m?.[1]||'';}$('qr').hidden=true;await $('status').onclick();return;}}$('state').textContent='扫码检测结束，请重新登录';}catch(e){$('state').textContent=e.message}};\n$('play').onclick=async()=>{const mid=$('mid').value.trim(),media=$('media').value.trim();if(!/^[A-Za-z0-9]{1,40}$/.test(mid))return;const a=$('audio');stage='';a.removeAttribute('src');a.load();$('direct').hidden=true;$('diag').textContent='请求授权…';$('play').disabled=true;try{const q=new URLSearchParams({quality:'128',resType:'play'});if(media)q.set('mediaId',media);const {r,d}=await api('/getMusicPlay/'+encodeURIComponent(mid)+'?'+q);const item=d.data?.playUrl?.[mid];stage='授权接口 HTTP '+r.status+' · MID '+mid;if(!item?.url){$('diag').textContent=stage+'\\n无播放链接 · '+(item?.restriction?.key||d.message||'原因未确认')+'\\n提示 '+(item?.restriction?.hint?.key||'无')+'\\n错误码 '+JSON.stringify(item?.restriction?.codes||{});return;}const u=new URL(item.url);if(u.protocol!=='https:'||u.username||u.password)throw Error('非 HTTPS 播放地址');stage+='\\n已返回播放链接 · CDN '+u.hostname;$('diag').textContent=stage+'\\n加载音频…';$('direct').href=u.href;$('direct').hidden=false;a.src=u.href;a.load();try{await a.play()}catch(e){if(!a.error)$('diag').textContent=stage+'\\n请手动点击播放 · '+e.name;}}catch(e){$('diag').textContent=stage+'\\n'+e.message;}finally{$('play').disabled=false;}};\n$('audio').onerror=()=>{if(stage&&$('audio').getAttribute('src'))$('diag').textContent=stage+'\\n播放器错误 '+$('audio').error?.code;};$('audio').onplaying=()=>{$('diag').textContent=stage+'\\n实际播放成功';};\n</script></html>", { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer", "Content-Security-Policy": "default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; media-src https:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'" } });
    }

    const response = await handleRequest(
      new Request(url, request),
      process.env
    );

    const headers = new Headers(response.headers);

    for (const [key, value] of Object.entries(corsHeaders)) {
      headers.set(key, value);
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }
};
