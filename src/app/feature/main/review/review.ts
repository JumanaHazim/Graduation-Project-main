import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ReviewItem {
  id: number;
  name: string;
  avatar: string;
  category: 'Buyers' | 'Sellers' | 'Investors';
  roleLabel: string;
  rating: number;
  date: string;
  comment: string;
}

export interface PendingReview {
  id: number;
  rating: number;
  comment: string;
  submittedAt: string;
  status: 'pending';
}

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './review.html',
  styleUrl: './review.css',
})
export class Review {
  @Output() reviewSubmitted = new EventEmitter<PendingReview>();

  stars = [1, 2, 3, 4, 5];
  categories: Array<'All' | 'Buyers' | 'Sellers' | 'Investors'> = [
    'All',
    'Buyers',
    'Sellers',
    'Investors',
  ];
  selectedCategory: 'All' | 'Buyers' | 'Sellers' | 'Investors' = 'All';

  averageRating = 4.6;
  totalReviews = 847;


  isModalOpen = false;
  isSubmittedSuccess = false;
  newRating = 0;
  hoverRating = 0;
  newComment = '';


  pendingReviews: PendingReview[] = [];

 
  reviews: ReviewItem[] = [
    {
      id: 1,
      name: 'Sara Mahmoud',
      avatar: 'https://i.pravatar.cc/150?img=47',
      category: 'Buyers',
      roleLabel: 'Home Buyer',
      rating: 5,
      date: 'November 2025',
      comment:
        'The team made our first home-buying experience completely stress-free. They listened to our budget and helped us secure a great apartment below asking price. Incredible support from start to finish!',
    },
    {
      id: 2,
      name: 'Karim Abdelrahman',
      avatar: 'https://i.pravatar.cc/150?img=11',
      category: 'Sellers',
      roleLabel: 'Property Seller',
      rating: 4,
      date: 'October 2025',
      comment:
        'Selling our family property took a bit of paperwork at the beginning, but their professional staging and targeted marketing brought serious buyers within two weeks. Very satisfied with the final deal.',
    },
    {
      id: 3,
      name: 'Nourhan El-Sayed',
      avatar: 'https://i.pravatar.cc/150?img=32',
      category: 'Investors',
      roleLabel: 'Real Estate Investor',
      rating: 5,
      date: 'November 2025',
      comment:
        'As an investor, I need a team I can trust implicitly. Their local market insights and detailed rental yield analyses have been absolutely invaluable to scaling my portfolio.',
    },
    {
      id: 4,
      name: 'Tarek Mansour',
      avatar: 'https://i.pravatar.cc/150?img=12',
      category: 'Buyers',
      roleLabel: 'Home Buyer',
      rating: 4,
      date: 'September 2025',
      comment:
        'Strong negotiation skills. They spotted a contract detail during due diligence that saved us a lot of money before closing. Overall a smooth and trustworthy experience.',
    },
    {
      id: 5,
      name: 'Yasmin Hassan',
      avatar: 'https://i.pravatar.cc/150?img=44',
      category: 'Sellers',
      roleLabel: 'Property Seller',
      rating: 3,
      date: 'August 2025',
      comment:
        'The closing process took slightly longer than we initially expected due to bank procedures, though the agents were polite, responsive, and kept us updated throughout.',
    },
    {
      id: 6,
      name: 'Omar Al-Qasimi',
      avatar: 'https://i.pravatar.cc/150?img=15',
      category: 'Investors',
      roleLabel: 'Real Estate Investor',
      rating: 5,
      date: 'October 2025',
      comment:
        'A seamless commercial transaction. Their portfolio management advice helped us diversify into multi-family units effortlessly. Excellent analytical reporting and communication.',
    },
  ];

  get filteredReviews(): ReviewItem[] {
    if (this.selectedCategory === 'All') {
      return this.reviews;
    }
    return this.reviews.filter((r) => r.category === this.selectedCategory);
  }

  get canSubmit(): boolean {
    return this.newRating > 0 && this.newComment.trim().length > 0;
  }

  selectCategory(category: 'All' | 'Buyers' | 'Sellers' | 'Investors'): void {
    this.selectedCategory = category;
  }

  openReviewModal(): void {
    this.isSubmittedSuccess = false;
    this.isModalOpen = true;
  }

  closeReviewModal(): void {
    this.isModalOpen = false;
    this.isSubmittedSuccess = false;
    this.newRating = 0;
    this.hoverRating = 0;
    this.newComment = '';
  }

  setRating(star: number): void {
    this.newRating = star;
  }

  submitForAdminApproval(): void {
    if (!this.canSubmit) return;

    const pendingItem: PendingReview = {
      id: Date.now(),
      rating: this.newRating,
      comment: this.newComment.trim(),
      submittedAt: new Date().toISOString(),
      status: 'pending',
    };

   
    this.pendingReviews.push(pendingItem);
    this.reviewSubmitted.emit(pendingItem);

 
    this.isSubmittedSuccess = true;
    setTimeout(() => {
      if (this.isModalOpen) {
        this.closeReviewModal();
      }
    }, 2200);
  }

  trackById(_index: number, item: ReviewItem): number {
    return item.id;
  }
}