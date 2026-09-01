<?php

namespace Drupal\korix_departamento\Controller;

use Drupal\Core\Controller\ControllerBase;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

/**
 * Redirige las URL antiguas /category/departamentos/* a la nueva
 * URL de detalle /departamentos/*.
 *
 * Marca: Korix
 */
class RedirectController extends ControllerBase {

  /**
   * Redirección permanente (301) del slug antiguo.
   */
  public function legacyRedirect(string $slug): RedirectResponse {
    $term = \korix_departamento_find_term($slug);

    if (!$term) {
      throw new NotFoundHttpException();
    }

    $target = '/departamentos/' . \korix_departamento_slugify($term->label());

    return new RedirectResponse($target, RedirectResponse::HTTP_MOVED_PERMANENTLY);
  }

}