import mariaScreenshot from '../assets/reviews/maria-rivero.png';
import yuriScreenshot from '../assets/reviews/yuri-mielnikowicz.png';

interface Review {
  name: string;
  screenshot: string;
}

export const reviews: Review[] = [
  {
    name: 'Maria Rivero',
    screenshot: mariaScreenshot,
  },
  {
    name: 'Yuri Mielnikowicz',
    screenshot: yuriScreenshot,
  },
];
