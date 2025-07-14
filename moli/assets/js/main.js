$(document).ready(function () {
  $(window).scroll(function () {
    $("nav").toggleClass("scrolled", $(this).scrollTop() > 400);
  });
  $(".carousel").carousel("next");
  initialget();
  onclick();
  $(".carousel").carousel({
    interval: 3000,
  });
});

// 1. Casa Pichilemu
// 2. Casa Tongoy
// 3. Casa Maitencillo
// 4. Casa Pachingo
// 5. Casa Condominio Agua Dulce - Huentelauquen
// 6. Casa Condominio Brisas de Santo Domingo
// 7. Casa Isla Tranqui - Chiloé
// 8. Casa Condominio Bosquemar de Tunquen
// 9. Casa Ñirehuao - Coyhaique
// 10. Casa Reserva Oasis de la Campana
// 11. Casa Matanzas
// 12. Casa Lago Rupanco

var proyectos = [
  {
    src: "assets/img/proyectos/CASAPICHILEMU/1-min.jpg",
    caption: "Casa Pichilemu",
    name: "CASAPICHILEMU",
    num: 19,
  },
  {
    src: "assets/img/proyectos/BAHIADELTANGUE/4-min.jpg",
    caption: "Casa Tongoy",
    name: "BAHIADELTANGUE",
    num: 12,
  },
  {
    src: "assets/img/proyectos/CASAMAITENCILLO/3-min.jpg",
    caption: "Casa Maitencillo",
    name: "CASAMAITENCILLO",
    num: 22,
  },
  {
    src: "assets/img/proyectos/CASAPACHINGO/6-min.jpg",
    caption: "Casa Pachingo",
    name: "CASAPACHINGO",
    num: 19,
  },
  {
    src: "assets/img/proyectos/ALCALDE/6-min.jpg",
    caption: "Casa Condominio Agua Dulce - Huentelauquen ",
    name: "ALCALDE",
    num: 7,
  },
  {
    src: "assets/img/proyectos/BASCUNAN/2-min.jpg",
    caption: "Casa Condominio Brisas de Santo Domingo",
    name: "BASCUNAN",
    num: 7,
  },
  {
    src: "assets/img/proyectos/CORREA/4-min.jpg",
    caption: "Casa Isla Tranqui - Chiloé",
    name: "CORREA",
    num: 6,
  },
  {
    src: "assets/img/proyectos/MUNOZ/0-min.jpg",
    caption: "Casa Condominio Bosquemar de Tunquen",
    name: "MUNOZ",
    num: 3,
  },
  {
    src: "assets/img/proyectos/NIREHUAO/9-min.jpg",
    caption: "Casa Ñirehuao - Coyhaique ",
    name: "NIREHUAO",
    num: 16,
  },
  {
    src: "assets/img/proyectos/OASIS/7-min.jpg",
    caption: "Casa Reserva Oasis de la Campana",
    name: "OASIS",
    num: 11,
  },
  {
    src: "assets/img/proyectos/MATANZAS/30-min.jpg",
    caption: "Casa Matanzas",
    name: "MATANZAS",
    num: 33,
  },
  {
    src: "assets/img/proyectos/RUPANCO/2-min.jpg",
    caption: "Casa Lago Rupanco",
    name: "RUPANCO",
    num: 13,
  },
  {
    src: "assets/img/proyectos/CAMPOMAR/6-min.jpg",
    caption: "Casa Condominio Campomar de Tunquen ",
    name: "CAMPOMAR",
    num: 15,
  },
  {
    src: "assets/img/proyectos/PUERTOVARAS/0-min.jpg",
    caption: "Casa Puerto Varas",
    name: "PUERTOVARAS",
    num: 8,
  },
  {
    src: "assets/img/proyectos/RAPEL/1-min.jpg",
    caption: "Casa Lago Rapel",
    name: "RAPEL",
    num: 7,
  },
  {
    src: "assets/img/proyectos/BRISASCHICUREO/14-min.jpg",
    caption: "Casa Las Brisas de Chicureo",
    name: "BRISASCHICUREO",
    num: 28,
  },
  {
    src: "assets/img/proyectos/CASAMOLINOVIEJO/12-min.jpg",
    caption: "Casa molino viejo",
    name: "CASAMOLINOVIEJO",
    num: 16,
  },
  {
    src: "assets/img/proyectos/CASABLANCA/13-min.jpg",
    caption: "Casa Blanca",
    name: "CASABLANCA",
    num: 18,
  },
  {
    src: "assets/img/proyectos/CASAOLMUE/5-min.jpg",
    caption: "Casa Olmue",
    name: "CASAOLMUE",
    num: 14,
  },
  {
    src: "assets/img/proyectos/CASCADASXREGION/5-min.jpg",
    caption: "Casa Cascada X region",
    name: "CASCADASXREGION",
    num: 6,
  },
  {
    src: "assets/img/proyectos/PROYECTOCHILOE/5-min.jpg",
    caption: "Casa Chiloe",
    name: "PROYECTOCHILOE",
    num: 8,
  },
  {
    src: "assets/img/proyectos/PROYECTOCONARIPE/2-min.jpg",
    caption: "Casa Coñaripe",
    name: "PROYECTOCONARIPE",
    num: 7,
  },
  {
    src: "assets/img/proyectos/CHILOE1/1-min.jpg",
    caption: "Chiloe",
    name: "CHILOE1",
    num: 11,
  },
  {
    src: "assets/img/proyectos/CHILOE2/3-min.jpg",
    caption: "Chiloe",
    name: "CHILOE2",
    num: 17,
  },
  //   {
  //     src: "assets/img/proyectos/PRYCOCHAMO/1-min.jpg",
  //     caption: "Casa Cochamó",
  //     name: "PRYCOCHAMO ",
  //     num: 8
  //   }
];

function initialget() {
  var html = "";

  proyectos.map((item, index) => {
    html +=
      "<div id='" +
      index +
      "'class='col-imagen col-md-3 flex-box flex-justify-center flex-align-center'><a><img class='img-fluid' src='" +
      item.src +
      "'></a></div>";
  });
  $(".container-img").html(html);
}
function onclick() {
  $(".col-imagen").on("click", function () {
    id = $(this).attr("id");
    imagenes = [];
    i = 0;
    while (i < parseInt(proyectos[id].num)) {
      obj = {
        src:
          "assets/img/proyectos/" + proyectos[id].name + "/" + i + "-min.jpg",
        opts: {
          caption: proyectos[id].caption,
          thumb:
            "assets/img/proyectos/" + proyectos[id].name + "/" + i + "-min.jpg",
        },
      };
      imagenes.push(obj);
      i++;
    }
    $.fancybox.open(imagenes, {
      loop: true,
      slideShow: {
        autoStart: true,
        speed: 4000,
      },
      thumbs: {
        autoStart: true,
        hideOnClose: true,
        parentEl: ".fancybox-container",
        axis: "y",
      },
    });
  });
}
