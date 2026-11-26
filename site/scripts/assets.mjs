import sharp from 'sharp'; import fs from 'fs'; import path from 'path';
const R='..', O='public/assets';
const out=(p)=>{const f=path.join(O,p);fs.mkdirSync(path.dirname(f),{recursive:true});return f;};
const conv=async(src,dest,w,q=78)=>{const i=sharp(path.join(R,src));const m=await i.metadata();await i.resize({width:Math.min(w,m.width)}).webp({quality:q}).toFile(out(dest));console.log(dest,m.width+'x'+m.height);};
await conv('HERO/hero.jpg','hero/hero-principal.webp',2000,72);
await conv('PORTARIA/portaria.jpg','portaria/portaria-principal.webp',1400);
await conv('MAPA/mapa.jpg','mapa/implantacao-geral.webp',2000,80);
await conv('LOTES/lotes.jpg','mapa/aerea-lotes.webp',1600);
// crops of aerial
const m=await sharp(path.join(R,'LOTES/lotes.jpg')).metadata(); const W=m.width,H=m.height;
const crop=async(name,x0,y0,x1,y1)=>sharp(path.join(R,'LOTES/lotes.jpg')).extract({left:Math.round(x0*W),top:Math.round(y0*H),width:Math.round((x1-x0)*W),height:Math.round((y1-y0)*H)}).resize({width:1400}).webp({quality:76}).toFile(out(name));
await crop('lotes/aerea-norte.webp',0.28,0.43,0.99,0.62);
await crop('lotes/aerea-sul.webp',0.30,0.60,0.95,0.80);
await crop('lotes/aerea-campo.webp',0.0,0.0,0.75,0.5);
const G=fs.readdirSync(R+'/GOURMET'),I=fs.readdirSync(R+'/INFRAESTRUTURA'),L=fs.readdirSync(R+'/LOCALIZACAO'),N=fs.readdirSync(R+'/NATUREZA');
const gn=['gourmet-balcao','gourmet-churrasqueira','gourmet-varanda'];
for(let i=0;i<G.length;i++)await conv('GOURMET/'+G[i],`gourmet/${gn[i]}.webp`,1400);
const inn=['portao-acesso-aerea','portao-entrada','rua-pavimentada','vista-colinas','area-gourmet-sombra','lago-paisagismo-aerea'];
for(let i=0;i<I.length;i++)await conv('INFRAESTRUTURA/'+I[i],`infraestrutura/${inn[i]}.webp`,1400);
const nn=['bromelia','jardim-trilha','jardim-flores-lago','limoeiro','jardim-bromelias','calcada-flores'];
for(let i=0;i<N.length;i++)await conv('NATUREZA/'+N[i],`natureza/${nn[i]}.webp`,1400);
for(let i=0;i<L.length;i++)await conv('LOCALIZACAO/'+L[i],`localizacao/regiao-${i+1}.webp`,1400,74);
// logo with alpha
const {data,info}=await sharp(path.join(R,'LOGO/logo.png')).ensureAlpha().raw().toBuffer({resolveWithObject:true});
for(let p=0;p<data.length;p+=4){const mn=Math.min(data[p],data[p+1],data[p+2]);data[p+3]=Math.max(0,Math.min(255,Math.round((255-mn)*1.8)));}
const logo=await sharp(data,{raw:info}).png().trim().resize({height:360}).png().toBuffer();
fs.mkdirSync(O+'/logo',{recursive:true});
fs.writeFileSync(O+'/logo/logo-estancia.png',logo);
fs.copyFileSync(O+'/logo/logo-estancia.png','public/favicon.png');
