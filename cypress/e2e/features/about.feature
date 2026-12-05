Feature: Sección About con carrusel de compañeros

  Scenario: El usuario visualiza un carousel en la sección about
    Given el usuario navega a la sección about
    Then debería ver un carousel con las imágenes de los compañeros
    And debería ver un texto con el nombre de cada uno
    And debería ver una descripción sobre cada uno
    And debería ver una imagen de cada uno