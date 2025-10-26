   var a = 0;

    
    var cnter = setInterval(cont, 100); 

    function cont() {
        var tg = document.getElementById("cb");
        
        
        tg.textContent = a; 

        if (a < 100) {
    
            a = a + 1;

        } else {
    
            clearInterval(cnter);
        }
    }   




    var b = 0;
    var number = setInterval(nbr, 100); 
 function nbr() {
    var tg = document.getElementById("na");
     tg.textContent = b; 
    if (b < 86) {
            b = b + 1;
        } else {
            clearInterval(number);
        }
    }   



    var c = 0;
    
    
    var happycontmer= setInterval(hcp, 80); 

    function hcp() {
    
        var hco = document.getElementById("hc");
    
    
        hco.textContent = c; 
    

        if (c < 10000){
    
            c = c + 1;

        } else {
    
            clearInterval(happycontmer);
        }
    }  
    
    

    var d = 0;
    
    
    var staff= setInterval(stf, 90); 

    function stf() {
    
         var s = document.getElementById("st");
        
    
    
        s.textContent = d; 
    

        if (d < 900){
    
            d = d + 1;

        } else {
    
            clearInterval(staff);
        }
    }   


       
  AOS.init();