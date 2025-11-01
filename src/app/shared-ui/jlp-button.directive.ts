import { Directive, ElementRef, HostListener, } from '@angular/core';

@Directive({
  selector: '[appJlpButton]',
  standalone: true,
})
export class JlpButtonDirective {

  constructor(
    private elementRef: ElementRef
  ) {
    this.elementRef.nativeElement.style.padding = 'var(--space-4) var(--space-8)';
    this.elementRef.nativeElement.style['min-width'] = '44px';
    this.elementRef.nativeElement.style['min-height'] = '44px';
    this.elementRef.nativeElement.style['font-size'] = 'var(--text-sm)';
    this.elementRef.nativeElement.style['letter-spacing'] = '0.18em';
    this.elementRef.nativeElement.style['text-transform'] = 'uppercase';
    this.elementRef.nativeElement.style['border-radius'] = '999px';
    this.elementRef.nativeElement.style['transition'] = 'transform 0.25s ease, box-shadow 0.25s ease';
    this.addBlurStyles();
  }
  addFocusStyles() {
    if(!this.elementRef.nativeElement.disabled) {
      this.elementRef.nativeElement.style.background = 'linear-gradient(120deg, var(--plasma-orange), #ff9b4b)';
      this.elementRef.nativeElement.style.boxShadow = '0 18px 36px rgba(255, 155, 75, 0.35)';
      this.elementRef.nativeElement.style.transform = 'translateY(-2px)';
      this.elementRef.nativeElement.style['font-weight'] = 'var(--weight-semibold)';
    }
  }

  addBlurStyles() {
    this.elementRef.nativeElement.style.background = 'linear-gradient(120deg, rgba(123, 45, 252, 0.8), rgba(17, 5, 31, 0.9))';
    this.elementRef.nativeElement.style.boxShadow = '0 10px 24px rgba(17, 5, 31, 0.4)';
    this.elementRef.nativeElement.style.transform = 'translateY(0)';
    this.elementRef.nativeElement.style['font-weight'] = 'var(--weight-medium)';
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.addFocusStyles();
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.addBlurStyles();
  }

  @HostListener('focus') onFocus() {
    this.addFocusStyles();
  }

  @HostListener('blur') onBlur() {
    this.addBlurStyles();
  }
}
