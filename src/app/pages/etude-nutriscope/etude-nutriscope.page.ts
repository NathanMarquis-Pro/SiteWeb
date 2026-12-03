import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { LanguageService } from '../../i18n/language.service';
import { FigureImageId } from '../../i18n/translations';
import { LIENS } from '../../shared/liens';
import { NUTRISCOPE } from '../../sections/nutriscope/nutriscope.data';
import {
  ANOMALIES,
  BENCHMARK,
  MANQUANTS,
  METHODES_IMAGES,
  OUTILS_ASSISTANT,
  RAYONS,
  REGLES,
  SECTIONS,
  TOTAL_APRES,
  TOTAL_AVANT,
  USAGES,
  VOLUMES,
} from './etude-nutriscope.data';

/** Étude de cas NutriScope : classifieur d'images, assistant LLM outillé, prédiction du Nutri-Score et pipeline de données. */
@Component({
  selector: 'app-etude-nutriscope',
  templateUrl: './etude-nutriscope.page.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EtudeNutriscopePage {
  protected readonly langue = inject(LanguageService);
  protected readonly t = this.langue.t;
  protected readonly liens = LIENS;
  protected readonly nutriscope = NUTRISCOPE;

  protected readonly sections = SECTIONS;
  protected readonly methodesImages = METHODES_IMAGES;
  protected readonly outilsAssistant = OUTILS_ASSISTANT;
  protected readonly volumes = VOLUMES;
  protected readonly regles = REGLES;
  protected readonly anomalies = ANOMALIES;
  protected readonly usages = USAGES;
  protected readonly benchmark = BENCHMARK;

  private readonly dialogFigure = viewChild<ElementRef<HTMLDialogElement>>('dialogFigure');
  protected readonly figureAgrandie = signal<FigureImageId | null>(null);

  protected ouvrirFigure(id: FigureImageId): void {
    this.figureAgrandie.set(id);
    this.dialogFigure()?.nativeElement.showModal();
  }

  protected fermerFigure(): void {
    this.dialogFigure()?.nativeElement.close();
  }

  protected surClicBackdrop(event: MouseEvent, dialog: HTMLDialogElement): void {
    if (event.target === dialog) {
      this.fermerFigure();
    }
  }

  /** Part de produits manquants, avec la typographie de la langue (`29,3 %` / `29.3%`). */
  protected pourcent(manquants: number, total: number): string {
    const valeur = this.langue.nombre((manquants / total) * 100, 1);
    return this.langue.lang() === 'fr' ? `${valeur} %` : `${valeur}%`;
  }

  protected readonly manquants = computed(() =>
    MANQUANTS.map((m) => ({
      id: m.id,
      avant: this.langue.nombre(m.avant),
      avantPart: this.pourcent(m.avant, TOTAL_AVANT),
      apres: this.langue.nombre(m.apres),
      apresPart: this.pourcent(m.apres, TOTAL_APRES),
    })),
  );

  /** Largeur de chaque barre, relative au rayon le plus fourni. */
  protected readonly rayons = RAYONS.map((r) => ({ ...r, largeur: `${(r.produits / RAYONS[0].produits) * 100}%` }));

  /** Temps le plus court de chaque requête : mis en avant dans le tableau. */
  protected rapide(ligne: { pandas: number; duckdb: number; postgres: number }, valeur: number): boolean {
    return valeur === Math.min(ligne.pandas, ligne.duckdb, ligne.postgres);
  }

  protected temps(secondes: number): string {
    return this.langue.nombre(secondes, 2);
  }
}
