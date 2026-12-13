
$(document).ready(function() {

    // Mostrar el inicio al cargar la página
    $(".vista").hide();
    $("#inicio").fadeIn(1000);

    // EVENTO CLICK: cambiar entre secciones
    $(".menu-btn").click(function() {

        let vista = $(this).data("view");

        $(".vista").hide();
        $("#" + vista).fadeIn(600);

    });

    // EVENTO HOVER: mostrar detalles de las barras
    $(".barra").hover(

        function() {
            $(this).css("opacity", "0.7");
            $(this).attr("title",
                "Haz clic para conocer más sobre este mes");
        },

        function() {
            $(this).css("opacity", "1");
        }

    );

    // EVENTO CLICK: mostrar información de ventas
    $(".barra").click(function() {

        let mes = $(this).find("span").text();

        alert("Estás consultando las ventas del mes: " + mes);

    });

    // EVENTO CLICK: actualizar estadísticas
    $("#actualizar").click(function() {

        $(".tarjeta").fadeOut(300).fadeIn(700);

        alert("¡Los datos del panel han sido actualizados!");

    });

    // EVENTO KEYUP: buscar productos
    $("#buscador").keyup(function() {

        let busqueda = $(this).val().toLowerCase();

        $("#tablaInventario tr").filter(function(index) {

            if (index === 0) return;

            $(this).toggle(
                $(this).text().toLowerCase().indexOf(busqueda) > -1
            );

        });

    });

    // EVENTO KEYDOWN: limpiar búsqueda con Escape
    $("#buscador").keydown(function(event) {

        if (event.key === "Escape") {

            $(this).val("");
            $("#tablaInventario tr").show();

        }

    });

    // EVENTO KEYUP: detectar cuando se suelta una tecla
    $("#buscador").keyup(function(event) {

        if (event.key === "Enter") {
            alert("Búsqueda realizada correctamente.");
        }

    });

    // EFECTO SLIDETOGGLE: mostrar u ocultar información
    $(".ayuda h3").click(function() {

        $(".ayuda p").slideToggle(500);

    });

});
