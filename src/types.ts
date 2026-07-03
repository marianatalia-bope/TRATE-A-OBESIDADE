/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Pillar {
  id: number;
  title: string;
  description: string;
  benefits: string[];
}

export interface BenefitReason {
  title: string;
  description: string;
}

export interface Bonus {
  title: string;
  subtitle: string;
  description: string;
  originalPrice: number;
  value: string;
}

export interface Testimonial {
  name: string;
  role: string;
  ageOfChild: string;
  before: string;
  after: string;
  quote: string;
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    score: number;
  }[];
}
