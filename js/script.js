(function(){
var tGPA=##TARGET##;
var w1=15,w2=20,w3=15,wE=50;

// Convert target 4.0 GPA to required percentage
// 4.0 = 90%+, 3.7 = 85%+, 3.3 = 80%+, 3.0 = 75%+, 2.7 = 70%+, 0 = below 50%
function gpaToPercent(g){
  if(g>=4.0)return 90;
  if(g>=3.7)return 85;
  if(g>=3.3)return 80;
  if(g>=3.0)return 75;
  if(g>=2.7)return 70;
  if(g>=2.3)return 65;
  if(g>=2.0)return 60;
  if(g>=1.7)return 55;
  if(g>=1.0)return 50;
  return 40;
}

// Convert percentage to 4.0 GPA
function percentToGPA(p){
  if(p>=90)return 4.0;
  if(p>=85)return 3.7;
  if(p>=80)return 3.3;
  if(p>=75)return 3.0;
  if(p>=70)return 2.7;
  if(p>=65)return 2.3;
  if(p>=60)return 2.0;
  if(p>=55)return 1.7;
  if(p>=50)return 1.0;
  return 0.0;
}

var tPercent=gpaToPercent(tGPA);

var mainTable=document.querySelector('table.table-striped');
if(!mainTable)return;
var hdrRow=mainTable.rows[0];
['Req CIA3(/50)','Req ESE(/100)','Proj GPA(/4.0)','Achievable?'].forEach(function(h){
  var td=document.createElement('td');
  td.innerHTML='<b>'+h+'</b>';
  td.style.cssText='background:#1a1a2e;color:white;padding:6px 10px;text-align:center;';
  hdrRow.appendChild(td);
});

for(var i=1;i<mainTable.rows.length;i++){
  var row=mainTable.rows[i];
  if(!row.cells[1])continue;
  var cia1=0,cia2=0;
  var allTds=Array.from(row.querySelectorAll('td'));
  allTds.forEach(function(td){
    var t=td.innerText.trim();
    var m=t.match(/^(\d+)\/(\d+)$/);
    if(m){
      var val=parseInt(m[1]);
      var max=parseInt(m[2]);
      if(max===50&&cia2===0)cia2=val;
      else if(max===20)cia1=val*2.5;
    }
  });

  var hascia1=cia1>0;
  var hascia2=cia2>0;

  // contrib is out of 100 scaled by weight
  var contrib=(hascia1?(cia1/50)*w1:0)+(hascia2?(cia2/50)*w2:0);
  var usedWeight=(hascia1?w1:0)+(hascia2?w2:0);

  // Current projected percentage and GPA based on marks so far
  var projPercent=usedWeight>0?Math.round((contrib/usedWeight)*100*10)/10:0;
  var projGPA=percentToGPA(projPercent);

  // Required remaining contribution
  var remaining=tPercent-contrib;

  // Split remaining across CIA3 and ESE proportionally
  var rCIA3=Math.max(0,Math.min(50,Math.round((remaining/(w3+wE))*50*10)/10));
  var afterCIA3=contrib+((rCIA3/50)*w3);
  var rESE=Math.max(0,Math.min(100,Math.round(((tPercent-afterCIA3)/wE)*100*10)/10));

  var ok=rCIA3<=50&&rESE<=100;

  function mkCell(txt,bg){
    var td=document.createElement('td');
    td.innerText=txt;
    td.style.cssText='background:'+bg+';text-align:center;padding:4px 8px;font-weight:bold;';
    return td;
  }

  row.appendChild(mkCell(rCIA3+'/50',rCIA3<=35?'#d4edda':'#f8d7da'));
  row.appendChild(mkCell(rESE+'/100',rESE<=70?'#d4edda':'#f8d7da'));
  row.appendChild(mkCell(projGPA.toFixed(1),'#fff3cd'));
  row.appendChild(mkCell(ok?'Yes':'No',ok?'#d4edda':'#f8d7da'));
}
})()