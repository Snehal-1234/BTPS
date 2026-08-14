function newdetails(){
   document.getElementById('formid').reset();
   document.getElementById('formid').action='dagascylinders_ajax.php?$oper=save';
   document.getElementById('formid').target="_self";
}

// function savedetails()
// {
//    document.getElementById('formid').submit();
//   document.getElementById('formid').action='dagascylinders_ajax.php?&oper=save';
//    document.getElementById('formid').target="_self";  
// 




function savedetails()
{
  //  var btps=document.getElementById('btps').value;
  //  var linno=document.getElementById('linno').value;
  //  var srno=document.getElementById('srno').value;
  //  var batch=document.getElementById('batch').value;
  //  var test=document.getElementById('test').value;
  //  document.getElementById('formid').submit();
  // document.getElementById('formid').action='refrigerantgascylinders_ajax.php?&oper=save&btps='+btps+'
  // &linno='+linno+'&srno='+srno+'&batch='+batch+'&test='+test+';
  //  document.getElementById('formid').target="_self";  
var id = document.getElementById('id').value;
var btps  = document.getElementById('btps').value;
var linno = document.getElementById('linno').value;
var srno  = document.getElementById('srno').value;
var batch = document.getElementById('batch').value;
var pmmono  = document.getElementById('pmmono').value;
var ispart  = document.getElementById('ispart').value;
var wc  = document.getElementById('wc').value;
var gc  = document.getElementById('gc').value;
var wp  = document.getElementById('wp').value;
var tp  = document.getElementById('tp').value;
var ws  = document.getElementById('ws').value;
var it = document.getElementById('it').value;
var tareweight = document.getElementById('tareweight').value;
var sr = document.getElementById('sr').value;
var nameofgas  = document.getElementById('nameofgas').value;


var form = document.getElementById('formid');

form.action = 'dagascylinders_ajax.php?oper=save'
            + '&id=' +encodeURIComponent(id)
            + '&btps=' + encodeURIComponent(btps)
            + '&linno=' + encodeURIComponent(linno)
            + '&srno=' + encodeURIComponent(srno)
            + '&batch=' + encodeURIComponent(batch)
            + '&pmmono=' + encodeURIComponent(pmmono)
            + '&ispart='+ encodeURIComponent(ispart)
            + '&wc='+ encodeURIComponent(wc)
            + '&gc='+ encodeURIComponent(gc)
            + '&wp='+ encodeURIComponent(wp)
            + '&tp='+ encodeURIComponent(tp)
            + '&ws='+ encodeURIComponent(ws)
            + '&it='+ encodeURIComponent(it)
            + '&tareweight='+ encodeURIComponent(tareweight)
            + '&sr='+ encodeURIComponent(sr)
            + '&nameofgas='+ encodeURIComponent(nameofgas) ;

form.target = '_self';
form.submit();


}


function canceldetails()
{
   document.getElementById('formid').reset();
   document.getElementById('formid').action='dagascylinders_ajax.php?$oper=save';
   document.getElementById('formid').target="_self";
}

// function closedetails()
// {
//    window.history.back();
//    document.getElementById('formid').action='dagascylinders_ajax.php?$oper=save';
//    document.getElementById('formid').target="_self";
// }

function closedetails()
{
    window.location.href = 'dashboard.php';
}

  
 
function searchdetails()
{

               document.getElementById("btps").disabled=false;
               document.getElementById("srno").disabled=true;
              // document.getElementById("branchname").disabled=true;
              

              document.getElementById("new").disabled=false;
              document.getElementById("save").disabled=false;
              document.getElementById("cancel").disabled=true;
              document.getElementById("close").disabled=true;
              document.getElementById("print").disabled=true;

              document.getElementById("new").style.opacity='1';
              document.getElementById("save").style.opacity='1';
              document.getElementById("cancel").style.opacity='0.6';
              document.getElementById("close").style.opacity='0.6';
              document.getElementById("print").style.opacity='1';

}