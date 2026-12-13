// Draws the oscilloscope grid and animated sine wave in the hero section
(function(){
 var g=document.getElementById('grid'),s='';
 for(var x=0;x<=800;x+=50)s+='<line x1="'+x+'" y1="0" x2="'+x+'" y2="110"/>';
 for(var y=5;y<=110;y+=25)s+='<line x1="0" y1="'+y+'" x2="800" y2="'+y+'"/>';
 g.innerHTML=s;
 var d='',i;
 for(i=0;i<=400;i++){var X=i*2,Y=55-40*Math.sin(i/400*Math.PI*6);d+=(i?'L':'M')+X+' '+Y.toFixed(1)}
 var w=document.getElementById('wave');w.setAttribute('d',d);
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var L=w.getTotalLength();
 w.style.strokeDasharray=L;w.style.strokeDashoffset=L;
 w.getBoundingClientRect();
 w.style.transition='stroke-dashoffset 2.4s ease-out';
 w.style.strokeDashoffset=0;
})();
