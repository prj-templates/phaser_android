// Transition Manager - Smooth screen transitions

export default class TransitionManager {
  static fadeOut(element, duration = 300) {
    return new Promise(resolve => {
      element.style.transition = `opacity ${duration}ms ease-out`;
      element.style.opacity = '0';
      setTimeout(() => {
        resolve();
      }, duration);
    });
  }

  static fadeIn(element, duration = 300) {
    return new Promise(resolve => {
      element.style.opacity = '0';
      element.style.transition = `opacity ${duration}ms ease-in`;
      
      // Force reflow
      element.offsetHeight;
      
      element.style.opacity = '1';
      setTimeout(() => {
        resolve();
      }, duration);
    });
  }

  static async crossFade(oldElement, newElement, duration = 300) {
    await this.fadeOut(oldElement, duration);
    oldElement.style.display = 'none';
    newElement.style.display = 'block';
    await this.fadeIn(newElement, duration);
  }

  static slideIn(element, direction = 'right', duration = 400) {
    return new Promise(resolve => {
      const transforms = {
        right: 'translateX(100%)',
        left: 'translateX(-100%)',
        up: 'translateY(-100%)',
        down: 'translateY(100%)'
      };

      element.style.transform = transforms[direction];
      element.style.transition = `transform ${duration}ms ease-out`;
      
      // Force reflow
      element.offsetHeight;
      
      element.style.transform = 'translateX(0) translateY(0)';
      setTimeout(() => {
        resolve();
      }, duration);
    });
  }
}

