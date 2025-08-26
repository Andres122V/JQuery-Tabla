// $("#bot-agregar").mouseover(function(){
//     $(this).html("<button type='button' id='bot-agregar' class='btn btn-primary'> <i class='bi bi-patch-plus-fill'></i> Agregar</button>")
// })

// $("#bot-agregar").mouseout(function () {
//     // acción cuando sales con el mouse 
//     $(this).html("<button type='button' id='bot-agregar' class='btn btn-primary'> <i class='bi bi-patch-plus'></i> Agregar</button>");
//   })

$("#bot-agregar").click(function(){
    var nomb = $("#nomb").val().trim();
    var ID = $("#ID").val().trim();
    var correo = $("#correo").val().trim();
    var dirrecion = $("#direccion").val().trim();
    if(nomb != "" && ID != "" && correo != "" && dirrecion != ""){
    $("#table1").append(
            "<tr>" +
                "<td>" + nomb + "</td>" +
                "<td>" + ID + "</td>" +
                "<td>" + correo + "</td>" +
                "<td>" + dirrecion + "</td>" +
                "<td> <button type='button' class='btn btn-primary btn-delete'  > <i class='bi bi-x-octagon'></i> Eliminar</button> </td>" +
            "</tr>");
            
    $("#nomb, #ID, #correo, #direccion").val("");
    }else{
        alert("No colocastes todos los datos")
    }
})
$(document).on("click", ".btn-delete", function () {
    $(this).closest("tr").remove(); // elimina la fila entera
});