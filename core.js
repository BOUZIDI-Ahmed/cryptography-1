/* Small tools shared by all the parts of the course. */
window.PARTS={};
window.TITLES=['','Introduction to cryptography','Caesar cipher and modulo 26','Affine cipher','Substitution and frequencies','Vigenère cipher','Transposition ciphers','Bits, XOR and one-time pad','Feistel and DES','S-DES by hand','AES: the four operations','AES: field, keys and modes','RSA','Diffie-Hellman, signature, MAC'];
window.X={
 mod:(a,n=26)=>((a%n)+n)%n,
 L:x=>String.fromCharCode(65+x),
 N:c=>c.charCodeAt(0)-65,
 clean:s=>s.normalize('NFD').toUpperCase().replace(/[^A-Z]/g,''),
 shift:(s,k)=>s.replace(/[A-Z]/g,c=>X.L(X.mod(X.N(c)+k))),
 rnd:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),
 mix:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=X.rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a},
 pick:a=>a[X.rnd(0,a.length-1)],
 esc:s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),
 p:s=>`<span class="p">${s}</span>`,k:s=>`<span class="k">${s}</span>`,c:s=>`<span class="c">${s}</span>`,
 neg:x=>x<0?'−'+-x:''+x,
 tiles:(s,t)=>`<div class="tiles ${t}">${[...s].map(l=>l===' '?'<i class="gap"></i>':`<i>${l}</i>`).join('')}</div>`,
 table:rows=>`<div class="scroll"><table>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`,
 /* the full table of a Caesar cipher: dir = 1 to encrypt, -1 to decrypt */
 caesar:(s,k,dir=1)=>{const a=[...s],n=a.map(X.N),m=n.map(x=>x+dir*k),A=dir>0?X.p:X.c,B=dir>0?X.c:X.p;return X.table([[dir>0?'Plaintext':'Ciphertext',...a.map(A)],['Number',...n],[dir>0?`Add ${k}`:`Subtract ${k}`,...m.map(X.neg)],['Modulo 26',...m.map(x=>X.mod(x))],[dir>0?'Ciphertext':'Plaintext',...m.map(x=>B(X.L(X.mod(x))))]])},
 /* a question with choices: the good answer first, then wrong ones; repeated answers are removed */
 q:(q,good,bad,why)=>{const g=String(good),o=X.mix([g,...[...new Set(bad.map(String))].filter(b=>b!==g).slice(0,3)]);return{q,opts:o,ok:o.indexOf(g),why}},
 wheel:(k,mid='',disk='#fff')=>{const ab=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],ring=(r,cls)=>ab.map((l,i)=>`<g transform="rotate(${i*360/26} 150 150)"><text x="150" y="${r}">${l}</text></g>`).join(''),lines=(a,b)=>ab.map((_,i)=>`<path d="M150 ${a}V${b}" stroke="#ffffff66" transform="rotate(${(i+.5)*360/26} 150 150)"/>`).join('');
  return`<svg class="wheel" viewBox="0 0 300 300" role="img" aria-label="Caesar wheel: A becomes ${X.L(X.mod(k))}"><circle cx="150" cy="150" r="146" fill="#b52a23"/>${lines(4,38)}${ring(26)}<g class="turn" style="transform:rotate(${-k*360/26}deg)"><circle cx="150" cy="150" r="112" fill="#17704a"/>${lines(38,72)}${ring(60)}</g><circle cx="150" cy="150" r="78" fill="${disk}"/><path d="M144 2h12l-6 9z" fill="#ffc93c"/>${mid}</svg>`}
};
