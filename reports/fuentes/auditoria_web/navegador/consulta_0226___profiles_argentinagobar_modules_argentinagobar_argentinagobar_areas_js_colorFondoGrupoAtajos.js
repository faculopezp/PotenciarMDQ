jQuery(document).ready(function () {
   //verifico si exxiste un grupo de atajos en el contenedor para atajos   
   if( jQuery(".section-sm").length)
   {
    //verifico si tiene jumbotron o jumbotron deprecado o viejo encabezado default 
    if( jQuery(".jumbotron").length) 
    {	   
     let grupoAtajos = jQuery(".section-sm");
     
     var encabezado = jQuery("#encabezado");
     
     var hijo = encabezado.children();
     
     var color = hijo.attr('class').split(' ')[0];

     var test = color.split('-');     
     
     if (test.length == 4) {
       color = 'bg-arg-' + test[2];
     }     
     
     //para los viejos encabezados o jumbotron deprecado, por defecto seteo color de fondo azul lighter
     if (color === 'container') color = 'bg-arg-azul';

     color = color + '-lighter';

     var nuevaClase = color + ' section-sm';

     grupoAtajos.attr("class", nuevaClase);

     jQuery(grupoAtajos).attr('id', 'superior');
    } else {
      jQuery('.section-sm .pane-atajos').parent().parent().hide();//ocultar grupo de atajos en el contenedor de atajos  
    }	    
   }
});
/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

