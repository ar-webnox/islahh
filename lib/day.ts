export const day=(back=0)=>{const d=new Date();d.setDate(d.getDate()-back);return d.toLocaleDateString('en-CA')}
