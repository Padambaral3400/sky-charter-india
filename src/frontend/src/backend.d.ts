import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface ContactForm {
    id: ContactFormId;
    name: string;
    createdAt: Timestamp;
    email: string;
    message: string;
    phone: string;
}
export interface Operator {
    id: OperatorId;
    status: OperatorStatus;
    createdAt: Timestamp;
    contactPerson: string;
    email: string;
    updatedAt: Timestamp;
    fleetDescription: string;
    licenseRef: string;
    companyName: string;
    phone: string;
    principalId: UserId;
}
export type ContactFormId = bigint;
export interface UpdateBlogPostArgs {
    title?: string;
    content?: string;
    isPublished?: boolean;
    seoMeta?: SeoMeta;
    publishDate?: string;
    excerpt?: string;
    category?: string;
}
export interface EmptyLegDeal {
    id: EmptyLegDealId;
    aircraftCategory: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    departureWindow: string;
    route: string;
    availabilityStatus: AvailabilityStatus;
}
export type OperatorId = bigint;
export type EmptyLegDealId = bigint;
export interface ContactFormArgs {
    name: string;
    email: string;
    message: string;
    phone: string;
}
export interface CreateBlogPostArgs {
    title: string;
    content: string;
    isPublished: boolean;
    seoMeta: SeoMeta;
    publishDate: string;
    excerpt: string;
    category: string;
}
export type QuoteId = bigint;
export interface CreateInquiryArgs {
    to: string;
    departureDate: string;
    budgetPreference?: string;
    from: string;
    name: string;
    whatsapp?: string;
    passengers: bigint;
    email: string;
    phone: string;
    returnDate?: string;
    aircraftType: string;
}
export interface CreateQuoteArgs {
    operatorId: OperatorId;
    notes?: string;
    validUntil: string;
    inquiryId: InquiryId;
    aircraftType: string;
}
export interface CreateEmptyLegDealArgs {
    aircraftCategory: string;
    departureWindow: string;
    route: string;
    availabilityStatus: AvailabilityStatus;
}
export interface Quote {
    id: QuoteId;
    createdAt: Timestamp;
    operatorId: OperatorId;
    notes?: string;
    validUntil: string;
    inquiryId: InquiryId;
    aircraftType: string;
}
export interface UpdateOperatorProfileArgs {
    contactPerson?: string;
    email?: string;
    fleetDescription?: string;
    licenseRef?: string;
    companyName?: string;
    phone?: string;
}
export interface UpdateEmptyLegDealArgs {
    aircraftCategory?: string;
    departureWindow?: string;
    route?: string;
    availabilityStatus?: AvailabilityStatus;
}
export interface BlogPost {
    id: BlogPostId;
    title: string;
    content: string;
    isPublished: boolean;
    seoMeta: SeoMeta;
    authorId: UserId;
    publishDate: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    excerpt: string;
    category: string;
}
export type UserId = Principal;
export type InquiryId = bigint;
export type BlogPostId = bigint;
export interface SeoMeta {
    metaDescription?: string;
    keywords?: string;
    metaTitle?: string;
}
export interface NewsletterSubscriber {
    subscribedAt: Timestamp;
    email: string;
}
export interface Inquiry {
    id: InquiryId;
    to: string;
    status: InquiryStatus;
    departureDate: string;
    budgetPreference?: string;
    from: string;
    name: string;
    createdAt: Timestamp;
    whatsapp?: string;
    passengers: bigint;
    email: string;
    updatedAt: Timestamp;
    customerId: UserId;
    phone: string;
    returnDate?: string;
    aircraftType: string;
}
export interface RegisterOperatorArgs {
    contactPerson: string;
    email: string;
    fleetDescription: string;
    licenseRef: string;
    companyName: string;
    phone: string;
}
export enum AvailabilityStatus {
    sold = "sold",
    reserved = "reserved",
    available = "available"
}
export enum InquiryStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    confirmed = "confirmed",
    quoted = "quoted"
}
export enum OperatorStatus {
    pending = "pending",
    approved = "approved",
    suspended = "suspended"
}
export enum Role {
    admin = "admin",
    customer = "customer",
    operator = "operator"
}
export interface backendInterface {
    bootstrapAdmin(): Promise<void>;
    createBlogPost(args: CreateBlogPostArgs): Promise<BlogPostId>;
    createEmptyLegDeal(args: CreateEmptyLegDealArgs): Promise<EmptyLegDealId>;
    createQuote(args: CreateQuoteArgs): Promise<QuoteId>;
    deleteBlogPost(id: BlogPostId): Promise<boolean>;
    deleteEmptyLegDeal(id: EmptyLegDealId): Promise<boolean>;
    getBlogPost(id: BlogPostId): Promise<BlogPost | null>;
    getBlogPosts(): Promise<Array<BlogPost>>;
    getContactForms(): Promise<Array<ContactForm>>;
    getEmptyLegDeals(): Promise<Array<EmptyLegDeal>>;
    getInquiries(): Promise<Array<Inquiry>>;
    getMyInquiries(): Promise<Array<Inquiry>>;
    getMyOperatorProfile(): Promise<Operator | null>;
    getMyQuotes(inquiryId: InquiryId): Promise<Array<Quote>>;
    getMyRole(): Promise<Role>;
    getNewsletterSubscribers(): Promise<Array<NewsletterSubscriber>>;
    getOperators(): Promise<Array<Operator>>;
    getQuotesForInquiry(inquiryId: InquiryId): Promise<Array<Quote>>;
    isAdminBootstrapped(): Promise<boolean>;
    registerOperator(args: RegisterOperatorArgs): Promise<OperatorId>;
    resetAndClaimAdmin(): Promise<void>;
    setUserRole(target: UserId, role: Role): Promise<void>;
    submitContactForm(args: ContactFormArgs): Promise<ContactFormId>;
    submitInquiry(args: CreateInquiryArgs): Promise<InquiryId>;
    subscribeNewsletter(email: string): Promise<void>;
    updateBlogPost(id: BlogPostId, args: UpdateBlogPostArgs): Promise<boolean>;
    updateEmptyLegDeal(id: EmptyLegDealId, args: UpdateEmptyLegDealArgs): Promise<boolean>;
    updateInquiryStatus(id: InquiryId, status: InquiryStatus): Promise<boolean>;
    updateOperatorProfile(args: UpdateOperatorProfileArgs): Promise<boolean>;
    updateOperatorStatus(id: OperatorId, status: OperatorStatus): Promise<boolean>;
}
