document.addEventListener("DOMContentLoaded", function () {

  /* ==========================================
     CREATE MODAL
     ========================================== */

  const modal = document.createElement("div");

  modal.className = "project-modal";

  modal.innerHTML = `
    <div class="project-modal-content">

      <button
        type="button"
        class="project-modal-close"
        aria-label="Close">
        &times;
      </button>

      <div class="project-modal-body">
        <div class="project-loading">
          Loading...
        </div>
      </div>

    </div>
  `;

  document.body.appendChild(modal);


  const modalContent =
    modal.querySelector(".project-modal-body");

  const closeButton =
    modal.querySelector(".project-modal-close");


  /* ==========================================
     OPEN MODAL
     ========================================== */

  function openProject(url) {

    modal.classList.add("open");

    document.body.classList.add("modal-open");

    modalContent.innerHTML = `
      <div class="project-loading">
        Loading project...
      </div>
    `;


    fetch(url)

      .then(function(response) {

        if (!response.ok) {
          throw new Error(
            "Could not load project"
          );
        }

        return response.text();

      })

      .then(function(html) {

        const parser =
          new DOMParser();

        const doc =
          parser.parseFromString(
            html,
            "text/html"
          );


        const content =
          doc.querySelector("main.content");


        if (!content) {

          modalContent.innerHTML = `
            <p>
              Unable to load project content.
            </p>
          `;

          return;
        }


        modalContent.innerHTML =
          content.innerHTML;

      })

      .catch(function(error) {

        console.error(error);

        modalContent.innerHTML = `
          <p>
            Unable to load this project.
          </p>
        `;

      });

  }


  /* ==========================================
     CLOSE MODAL
     ========================================== */

  function closeProject() {

    modal.classList.remove("open");

    document.body.classList.remove("modal-open");

  }


  closeButton.addEventListener(
    "click",
    closeProject
  );


  /* Click outside */

  modal.addEventListener(
    "click",
    function(event) {

      if (
        event.target === modal
      ) {

        closeProject();

      }

    }
  );


  /* Escape */

  document.addEventListener(
    "keydown",
    function(event) {

      if (
        event.key === "Escape" &&
        modal.classList.contains("open")
      ) {

        closeProject();

      }

    }
  );


  /* ==========================================
     PROJECT CARD CLICKS
     ========================================== */

  document.addEventListener(
    "click",
    function(event) {

      /*
       * Find the project card
       * that was clicked.
       */

      const card =
        event.target.closest(
          ".quarto-grid-item"
        );


      if (!card) {
        return;
      }


      /*
       * Find the link inside
       * the card.
       */

      const link =
        card.querySelector(
          "a"
        );


      if (!link) {
        return;
      }


      /*
       * Do not navigate to
       * the project page.
       */

      event.preventDefault();

      event.stopPropagation();


      /*
       * Open modal instead.
       */

      openProject(
        link.href
      );

    },
    true
  );

});