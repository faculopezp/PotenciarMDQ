(function ($) {
  Drupal.behaviors.infolegNormativaSearch = {
    attach: function (context, settings) {
      var $form = $('.infoleg-search-form', context);
      if (!$form.length) {
        return;
      }

      var $tipo = $form.find('select[name="tipo_norma"]');
      var $anio = $form.find('select[name="anio"]');
      var leyRoute = (settings.infoleg_normativa && settings.infoleg_normativa.ley_route) ? settings.infoleg_normativa.ley_route : null;

      function updateAnioState() {
        if (leyRoute && $tipo.val() === leyRoute) {
          $anio.val('').prop('disabled', true);
        }
        else {
          $anio.prop('disabled', false);
        }
      }

      $tipo.on('change', function () {
        updateAnioState();
      });

      // Run on load
      updateAnioState();
    }
  };

  // Agregamos este nuevo bloque para inicializar el calendario limpio
  Drupal.behaviors.infolegDatepickerLimpio = {
    attach: function (context, settings) {
      var $fields = $('.js-infoleg-datepicker', context);
      if ($fields.length && typeof $.fn.datepicker === 'function') {
        $fields.once('infoleg-date').datepicker({
          dateFormat: 'dd-mm-yy',
          changeMonth: true,
          changeYear: true,
          yearRange: "1853:+0"
        });
      }
    }
  };

  Drupal.behaviors.panelMenu = {
    attach: function (context) {
      const panelMenu = () => {
        // Usamos jQuery para compatibilidad segura con context (nodos DOM o jQuery objects de AJAX/CTools)
        const $details = $(context).find(".device-panel-menu").add($(context).filter(".device-panel-menu"));
        
        if (window.innerWidth >= 991) {
          $details.attr("open", "");
        } else if (window.innerWidth < 991) {
          $details.removeAttr("open");
        }
      };

      // Reemplaza al DOMContentLoaded (Drupal lo ejecuta al cargar la página y en llamadas AJAX)
      panelMenu();

      // Solo vinculamos el evento 'resize' en la carga inicial de la página
      if (context === document) {
        window.addEventListener('resize', panelMenu, true);
      }
    }
  };

  Drupal.behaviors.infolegJurisdiccionRedirect = {
    attach: function (context, settings) {
      $('.js-jurisdiccion-select', context).once('jurisdiccion-redirect').change(function() {
        var valor = $(this).val();
        // Va exactamente a la ruta requerida sin importar la carpeta local
        window.location.href = '/normativa?jurisdiccion=' + valor;
      });
    }
  };

  Drupal.behaviors.infolegAnchorSubmenu = {
    attach: function (context, settings) {
      function openAndScrollTo(hash) {
        if (!hash || hash === '#' || hash.length <= 1) {
          return;
        }

        var idWithoutHash = hash.replace(/^#/, '');
        var targetEl = document.getElementById(idWithoutHash);

        if (!targetEl) {
          try {
            targetEl = document.querySelector(hash);
          } catch (err) {}
        }

        if (!targetEl) {
          return;
        }

        var $target = $(targetEl);
        var $targetDetails = $target.is('details') ? $target : $target.closest('details');

        // Close all other content details accordions (excluding sidebar menu)
        var $allDetails = $('.details-container details, article details').not('.device-panel-menu');
        if ($targetDetails.length) {
          $allDetails.not($targetDetails).each(function () {
            this.removeAttribute('open');
            this.open = false;
          });

          // Open target details container
          $targetDetails.each(function () {
            this.setAttribute('open', 'open');
            this.open = true;
          });
        }

        // Scroll target element into view after DOM reflow
        setTimeout(function () {
          if (targetEl.scrollIntoView) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      }

      // 1. Event listener for sub-menu anchor links
      $('.blq-right-sub a[href^="#"]', context).once('infoleg-anchor-click').on('click', function (e) {
        var hash = $(this).attr('href');
        if (hash && hash.length > 1) {
          e.preventDefault();
          openAndScrollTo(hash);
          if (window.history && window.history.pushState) {
            window.history.pushState(null, null, hash);
          } else {
            window.location.hash = hash;
          }
        }
      });

      // 2. Event listener fallback for any anchor link targeting annexes or background sections
      $('a[href="#archivos-anexos"], a[href="#recursos-enlaces-anexos"], a[href="#antecedentes-normativos"]', context).once('infoleg-annex-click').on('click', function (e) {
        var hash = $(this).attr('href');
        if (hash && hash.length > 1) {
          e.preventDefault();
          openAndScrollTo(hash);
          if (window.history && window.history.pushState) {
            window.history.pushState(null, null, hash);
          } else {
            window.location.hash = hash;
          }
        }
      });

      // 3. Handle initial page load with hash in URL
      if (window.location.hash) {
        setTimeout(function () {
          openAndScrollTo(window.location.hash);
        }, 200);
      }

      // 4. Handle hashchange event
      $(window).once('infoleg-hashchange').on('hashchange', function () {
        openAndScrollTo(window.location.hash);
      });
    }
  };

  // Direct click on content details summaries: close other open accordions
  Drupal.behaviors.infolegContentAccordionToggle = {
    attach: function (context) {
      $('.details-container details > summary, article details > summary', context).not('.device-panel-menu summary').once('infoleg-summary-toggle').on('click', function () {
        var $thisDetails = $(this).closest('details');
        // If this details is currently closed, opening it should close all other content details
        if (!$thisDetails[0].open && !$thisDetails.hasAttribute('open')) {
          $('.details-container details, article details', context).not('.device-panel-menu').not($thisDetails).each(function () {
            this.removeAttribute('open');
            this.open = false;
          });
        }
      });
    }
  };


  Drupal.behaviors.infolegNormativaPredictiveClass = {
    attach: function (context, settings) {
      
      // Apuntamos ÚNICAMENTE a los select2 dentro de tu formulario
      $('#infoleg-normativa-search-form .select2-predictivo', context).once('predictive-class-init', function () {
        var $select = $(this);
        
        // 1. INICIALIZACIÓN DE SELECT2
        // Al no poner "placeholder" ni "allowClear", Select2 mostrará
        // la opción "Todos" (que tiene value="") como un ítem normal en la lista.
        $select.select2({
          width: "100%"
        });

        // 2. INYECCIÓN DE CLASES DE DISEÑO
        // Escuchamos el evento de apertura solo en tus selects
        $select.on('select2:open', function (e) {
          $('.select2-results').addClass('predictive');
          $('.select2-results__options').addClass('predictive');
        });
        
      });
      
    }
  };


  Drupal.behaviors.infolegSelect2Hr = {
      attach: function (context, settings) {
        // Apuntamos específicamente al ID de tu select
        var $select = $('#edit-tipo-norma', context);
        
        if ($select.length) {
          // 1. Solución al error: Deshabilitamos el item nativo para que NO sea clickeable
          $select.find('option[value="*"]').prop('disabled', true);
          
          // 2. Reiniciamos Select2 en este campo para aplicar el <hr>
          if ($select.hasClass('select2-hidden-accessible')) {
            $select.select2('destroy'); // Quitamos la inicialización previa
          }
          
          // Lo volvemos a inicializar con la plantilla personalizada
          $select.select2({
            placeholder: $select.data('placeholder'),
            templateResult: function (option) {
              // Solución visual: Si es el asterisco, dibujamos el <hr> en lugar del texto
              if (option.id === '*') {
                // return $('<hr style="margin: 5px 0; border: none; border-top: 1px solid #ccc;">');
                // return $('<hr>');
                return $('<hr class="m-y-05">');
              }
              return option.text;
            }
          });
        }
      }
    };


})(jQuery);



