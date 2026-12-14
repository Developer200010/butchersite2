# Iqbal Foods Multi-Store Ordering Platform

## 1. Document Purpose

This document defines the end-to-end product, UX, technical, integration, and delivery requirements for a configurable multi-store food ordering and store-operations web application.

The application will be built with:

- React
- TypeScript
- Node.js
- PostgreSQL
- REST APIs
- Responsive web design for desktop, tablet, and mobile

The revised scope represents one organization, Iqbal Foods, operating multiple stores. It is not currently a public SaaS marketplace for independent shop owners. A future subscription/Shop Owner model is described separately under `Future Extension`.

## 2. Product Summary

Iqbal Foods will provide customers with a simple way to select a store, configure meat or food products, place an order, select a same-day pickup window, and track the order.

Head Office Admin users will manage stores, coordinators, master products, SKUs, product variations, pricing configurations, and basic performance metrics.

Store Coordinators will manage day-to-day operations for their assigned store, including orders, butcher assignments, product availability, cancellations, pickup readiness, and completion.

## 3. Goals

### 3.1 Business Goals

- Support multiple Iqbal Foods stores from one application.
- Give Head Office centralized control over product definitions and store access.
- Allow each store to manage its own product availability.
- Reduce manual ordering errors through predefined product configurations.
- Improve store preparation and pickup visibility.
- Provide a reliable foundation for adding future stores.

### 3.2 Customer Goals

- Find and select a store.
- Browse only products available at that store.
- Select predefined weights, cuts, cleaning options, and portions.
- Understand estimated post-cleaning weight before ordering.
- Place an order without online payment.
- Receive useful SMS updates.
- Track order status and request cancellation when allowed.

### 3.3 Operational Goals

- Give Coordinators a clear order queue.
- Assign orders to available butchers.
- Control store-level availability.
- Pause new orders when the store is overloaded.
- Detect delayed preparation and missed pickups.
- Maintain a complete order history and status timeline.

## 4. User Roles and Permissions

### 4.1 Customer

Customers can:

- Register with full name, phone number, and email.
- Verify registration and login using SMS OTP.
- Select a store before browsing or ordering.
- View products available at the selected store.
- Select predefined product options.
- Add products to a cart.
- Place an order without online payment.
- View current and previous orders.
- Track order status.
- Request or perform cancellation according to order rules.
- Receive SMS notifications.

Customers cannot:

- Enter free-text butcher instructions.
- Select a specific butcher.
- Configure arbitrary product options.
- View another store's private data.

### 4.2 Store Coordinator

A Coordinator is an internal employee assigned to one or more specific stores by Head Office Admin.

Coordinators can:

- Access only assigned store data.
- View incoming orders.
- Assign and reassign orders to available butchers.
- Add, remove, and manage butcher records.
- Update butcher availability.
- Move orders through preparation statuses.
- Manage delayed and missed pickups.
- Mark products available or unavailable for the assigned store.
- Approve eligible cancellation requests.
- Pause or resume new order acceptance.
- Manually mark an order Complete after pickup.

Coordinators cannot:

- Create new stores.
- Modify the global master catalogue.
- View unrelated stores unless explicitly assigned.
- Change platform-level permissions.

### 4.3 Head Office Admin

Head Office Admin is the central organization-level administrator.

Head Office Admin can:

- Add, edit, activate, and deactivate stores.
- Create, activate, deactivate, and assign Coordinator accounts.
- Manage user permissions.
- Select and inspect stores through an admin store selector.
- Manage master products and SKUs.
- Manage weights, variations, cuts, cleaning options, portions, and pricing configurations.
- Upload and update product data through Excel bulk import.
- View basic operational KPIs across stores.

### 4.4 Butcher Record

The revised scope requires butcher records and availability management. A butcher does not need a separate login in the initial release unless this is approved as an extension.

Initial butcher data should include:

- Name
- Store
- Active/inactive status
- Availability status
- Optional contact information

## 5. Multi-Store Model

The application is multi-store (one organization managing several locations).

Each store must have isolated operational data while sharing the central master product catalogue.

### 5.1 Store Data Isolation

Store Coordinators may see only their assigned store data.

Customers may see only the selected store's:

- Available products
- Product availability
- Pickup options
- Orders they personally created

Head Office Admin may access all stores.

### 5.2 Store Management

Each store should support:

- Store name
- Store code or slug
- Address
- Contact details
- Opening and closing hours
- Active/inactive status
- Order acceptance status
- Store-specific product availability
- Assigned Coordinators
- Butcher records

### 5.3 Store Selection

Customers must select a store before browsing products or placing an order.

The store selector may be implemented as:

- Store cards
- Searchable dropdown
- Location-based selection in a future release

The selected store must remain visible throughout the customer journey.

## 6. Product and Catalogue Requirements

### 6.1 Master Catalogue

Head Office Admin manages the central catalogue.

Each master product should support:

- Product name
- Category
- SKU (unique product code)
- Description
- Product image
- Active/inactive status
- Weight options
- Cut-size options
- Cleaning options
- Cleaning-loss percentages
- Portion options
- Pricing configuration

### 6.2 Store Availability

The master catalogue is shared, but availability is store-specific.

For every store/product combination, the system should support:

- Available
- Unavailable
- Temporarily paused

Customers must not be able to order an unavailable product.

### 6.3 Product Configuration Rules

- Product options must be predefined per SKU.
- No customer free-text instructions are required.
- No customer butcher selection is required.
- A product can have different option sets from another product.
- Changes to relevant product selections must require renewed acknowledgement where applicable.

### 6.4 Excel Bulk Import

Head Office Admin can upload product configurations using Excel.

The import process should:

1. Accept an approved template.
2. Validate required columns.
3. Validate SKU uniqueness and format.
4. Validate numeric values and percentages.
5. Report row-level errors.
6. Preview changes before applying them where practical.
7. Create or update master product records.
8. Preserve existing store availability unless explicitly changed.

The final Excel template and supported columns must be approved before implementation.

## 7. Customer Ordering Flow

1. Customer opens the website.
2. Customer registers or logs in.
3. Customer verifies the phone number with SMS OTP.
4. Customer selects a store.
5. Customer browses available products.
6. Customer selects product options.
7. System retrieves applicable pricing from Business Central.
8. System displays the weight variation acknowledgement.
9. System displays the cleaning-loss acknowledgement.
10. Customer accepts the required acknowledgements.
11. Customer adds the item to the cart.
12. Customer selects a same-day pickup window.
13. Customer reviews store, products, options, price, and pickup time.
14. Customer submits the order without online payment.
15. System creates a unique order reference.
16. Customer receives order confirmation by SMS.
17. Store Coordinator processes the order.
18. Customer receives status updates.
19. Customer collects the order.
20. Coordinator manually marks the order Complete.

## 8. Weight and Cleaning Acknowledgements

The customer must accept two separate acknowledgements:

### 8.1 Weight Variation

The customer acknowledges a possible pre-cleaning weight variation of approximately plus or minus 10%.

### 8.2 Cleaning Loss

The customer acknowledges the configured cleaning-loss percentage for the selected SKU and cleaning option.

### 8.3 Estimated Weight

The system should calculate and display an estimated post-cleaning weight.

The system does not need to report actual historical cleaning loss in the initial scope.

The accepted acknowledgement values must be saved against the order so the order preserves the rules shown to the customer at purchase time.

## 9. Pricing and Business Central Integration

Business Central integration is inbound pricing only.

### 9.1 Included

- Retrieve SKU pricing through the available API.
- Match Business Central SKUs with application master products.
- Display the applicable price during ordering.
- Save the accepted product price against the order.
- Handle basic API errors.
- Handle unavailable pricing responses.

### 9.2 Excluded

- Sending orders to Business Central.
- Sending sales transactions to Business Central.
- Sending payment information to Business Central.
- Automatic ERP posting.

### 9.3 Pricing Failure Behaviour

If price retrieval fails or no valid price is available:

- Do not allow the product to be ordered at an unknown price.
- Display a clear customer-facing error.
- Log the integration failure.
- Show enough detail to help authorized staff troubleshoot the issue.

## 10. Cart and Orders

The cart must show:

- Selected store
- Product name
- SKU
- Selected weight
- Selected cut
- Selected cleaning option
- Selected portion
- Estimated post-cleaning weight
- Accepted price
- Quantity
- Item total
- Order total

The order record must preserve:

- Customer ID
- Store ID
- Order reference
- Selected product and SKU
- Selected options
- Accepted acknowledgement values
- Accepted price
- Pickup window
- Order status
- Status history
- Cancellation history
- Coordinator actions
- Creation and update timestamps

## 11. Order Statuses and State Rules

Supported statuses:

1. New
2. Assigned
3. In Process
4. Ready for Pickup
5. Delayed Pickup
6. Missed Pickup
7. Cancelled
8. Complete

### 11.1 Expected Transitions

```text
New -> Assigned -> In Process -> Ready for Pickup -> Complete
  |        |            |              |
  |        |            |              +-> Delayed Pickup -> Complete or Missed Pickup
  |        |            +-------------------------------> Cancelled by approval
  |        +--------------------------------------------> Cancelled by customer
  +-----------------------------------------------------> Cancelled by customer
```

### 11.2 Completion

The Coordinator manually marks the order Complete after the customer collects the order.

Automatic POS-based completion is excluded from the initial scope.

## 12. Cancellation Rules

- Customers may request cancellation for New and Assigned orders.
- Cancellation requests for In Process and Ready for Pickup orders require Coordinator approval.
- The system must record the cancellation reason or outcome where applicable.
- The order status must be updated after the cancellation decision.
- The customer must receive the relevant SMS notification.

## 13. Pickup Scheduling

The system supports six same-day pickup windows:

- 10 AM - 12 PM
- 12 PM - 2 PM
- 2 PM - 4 PM
- 4 PM - 6 PM
- 6 PM - 8 PM
- 8 PM - 10 PM

Rules:

- Past windows are disabled.
- The currently active window is disabled for new orders.
- Future windows for the same day remain selectable.
- No automatic capacity limit is required.
- No additional one-hour lead-time rule is required.
- No next-day booking is required in the initial scope.

## 14. Delayed, Missed, and Paused Orders

The Coordinator must be able to:

- Identify preparation-overdue orders.
- Mark ready orders as Delayed Pickup when appropriate.
- Reopen delayed orders for later collection on the same day.
- Mark uncollected orders as Missed Pickup after store closing.
- Pause new order acceptance when the store is overloaded.
- Resume new order acceptance.

When a store is paused, new order submission must be blocked even for customers already at checkout.

## 15. SMS Notifications

Required notifications:

- Registration OTP
- Login OTP
- Order confirmation
- Order moved to In Process
- Order Ready for Pickup
- Order completion
- Cancellation outcome
- One overdue pickup reminder

SMS provider configuration, sender identity, message templates, rate limits, and provider charges must be confirmed before production deployment.

## 16. Head Office Dashboard

The initial dashboard is operational, not advanced business intelligence.

It should display:

- Total orders
- Orders by store
- Completed orders
- Pending orders
- In-progress orders
- Cancelled orders
- Store-level order performance

The exact KPI list and layout must be confirmed during design approval.

## 17. UI/UX Requirements

### 17.1 Design Direction

- Maintain visual consistency with the existing Iqbal Foods website.
- Use a clean, trustworthy food-commerce visual style.
- Make store selection obvious.
- Make product configuration easy to understand.
- Make order status visible without overwhelming the customer.
- Keep Coordinator and Head Office screens task-focused.

### 17.2 Responsive Design

The application must support:

- Desktop
- Tablet
- Mobile

Core customer and operational flows must be tested at all three sizes.

### 17.3 Story-Driven Scrolling

Use a restrained storytelling approach on the public-facing landing/storefront experience:

1. Hero: introduce Iqbal Foods and the store-ordering promise.
2. Select a Store: explain that customers choose their preferred location.
3. Configure Products: visually demonstrate weight, cut, cleaning, and portions.
4. Choose Pickup: show the same-day pickup windows.
5. Track Order: show the simple preparation-to-pickup journey.
6. Call to Action: guide the user to select a store and begin ordering.

Animation requirements:

- Use CSS transitions and keyframes.
- Use IntersectionObserver for reveal-on-scroll behaviour where needed.
- Keep animations short and subtle.
- Prefer opacity, transform, and colour transitions.
- Respect `prefers-reduced-motion`.
- Do not use Three.js.
- Do not use GSAP.
- Do not create heavy 3D scenes or scroll-jacking behaviour.

### 17.4 Hover Preview Effects

Use lightweight hover previews for:

- Product cards
- Store cards
- Product options
- Dashboard order rows
- KPI cards

Examples:

- Product image scale of a few percent.
- Reveal of available options.
- Soft elevation or border highlight.
- Store card preview with opening status and pickup availability.
- Order row preview showing quick status information.

All hover effects must have an equivalent visible or focus state for touch and keyboard users.

### 17.5 Accessibility

- Keyboard-navigable controls.
- Visible focus states.
- Adequate colour contrast.
- Semantic HTML.
- Labels for form controls.
- Accessible modal acknowledgement dialogs.
- Reduced-motion support.
- Error messages readable by assistive technologies.

## 18. Recommended Technical Architecture

### 18.1 Frontend

- React
- TypeScript
- React Router
- Vite
- CSS Modules, Tailwind CSS, or an agreed styling system
- Form validation using a TypeScript-compatible schema library
- API client with typed request and response models
- React Query or an equivalent server-state solution
- Native CSS animations and IntersectionObserver

### 18.2 Backend

- Node.js
- TypeScript
- Express or Fastify
- REST API
- Authentication and authorization middleware
- Request validation
- Structured logging
- Centralized error handling
- Integration services for SMS and Business Central

### 18.3 Database

- PostgreSQL
- Migration-based schema management
- Transaction-safe order creation
- Foreign-key relationships
- Indexes for store, customer, order status, SKU, and pickup window queries
- Audit fields on important records

### 18.4 Suggested Supporting Services

- SMS provider selected by the client
- Object storage for product images, if required
- Managed PostgreSQL in production
- Secure secret management
- Error monitoring and application logs

## 19. Suggested Database Entities

- `users`
- `roles`
- `user_roles`
- `stores`
- `store_user_assignments`
- `butchers`
- `master_products`
- `product_skus`
- `product_weights`
- `product_cuts`
- `product_cleaning_options`
- `product_portions`
- `store_product_availability`
- `carts`
- `cart_items`
- `orders`
- `order_items`
- `order_item_options`
- `order_acknowledgements`
- `order_status_history`
- `cancellation_requests`
- `pickup_windows`
- `sms_messages`
- `business_central_price_logs`
- `excel_imports`
- `excel_import_errors`
- `audit_logs`

Every store-scoped record should include a `store_id` where applicable. Authorization must verify the user's store assignment before returning or mutating store data.

## 20. Suggested API Areas

### Authentication

- `POST /auth/register`
- `POST /auth/request-otp`
- `POST /auth/verify-otp`
- `POST /auth/logout`
- `GET /auth/me`

### Stores

- `GET /stores`
- `GET /stores/:storeId`
- `POST /admin/stores`
- `PATCH /admin/stores/:storeId`
- `POST /admin/stores/:storeId/activate`
- `POST /admin/stores/:storeId/deactivate`

### Coordinators and Butchers

- `POST /admin/coordinators`
- `PATCH /admin/coordinators/:coordinatorId`
- `POST /admin/coordinators/:coordinatorId/assign-store`
- `GET /stores/:storeId/butchers`
- `POST /stores/:storeId/butchers`
- `PATCH /butchers/:butcherId`

### Catalogue

- `GET /stores/:storeId/products`
- `GET /products/:productId`
- `POST /admin/products`
- `PATCH /admin/products/:productId`
- `POST /stores/:storeId/products/:productId/availability`
- `POST /admin/products/import`
- `GET /admin/products/import/:importId`

### Orders

- `POST /orders`
- `GET /orders`
- `GET /orders/:orderId`
- `POST /orders/:orderId/cancel`
- `GET /coordinator/orders`
- `POST /coordinator/orders/:orderId/assign`
- `POST /coordinator/orders/:orderId/status`
- `POST /coordinator/orders/:orderId/complete`
- `POST /coordinator/orders/:orderId/pause-related-action`

### Dashboard

- `GET /admin/dashboard/kpis`
- `GET /admin/dashboard/orders-by-store`
- `GET /stores/:storeId/dashboard`

## 21. Security Requirements

- Hash and securely store credentials where passwords are used.
- Use short-lived OTPs with rate limits.
- Do not expose SMS provider or Business Central credentials to the browser.
- Validate and authorize every store-scoped request on the server.
- Use parameterized queries or a safe ORM/query builder.
- Validate uploaded Excel files and limit file size.
- Prevent duplicate order submission using idempotency keys where practical.
- Record important administrative actions in audit logs.
- Apply secure HTTP headers and production CORS configuration.
- Use HTTPS in production.
- Configure backups and test database restoration.

## 22. Non-Functional Requirements

- Responsive on current Chrome, Firefox, Safari, and Edge versions.
- Clear loading, empty, success, and error states.
- Customer order submission must be transaction-safe.
- API errors must be logged with correlation information.
- The application must remain usable when an integration is temporarily unavailable.
- The interface should avoid unnecessary animation and layout shifts.
- The application should be deployable as separate frontend and backend services.

## 23. Testing Requirements

### 23.1 Unit Testing

- Product configuration calculations.
- Cleaning-loss estimate calculations.
- Pickup-window availability rules.
- Order status transition rules.
- Cancellation rules.
- Role and store authorization rules.
- Excel validation.

### 23.2 Integration Testing

- Registration and OTP flow.
- Business Central price retrieval.
- Order creation and persistence.
- Store-specific product availability.
- Coordinator store isolation.
- SMS notification dispatch.
- Excel import and error reporting.

### 23.3 End-to-End Testing

- Customer registration through order placement.
- Store selection and product filtering.
- Customer cancellation.
- Coordinator assignment and preparation workflow.
- Delayed and missed pickup workflow.
- Manual completion workflow.
- Head Office store and Coordinator management.
- Multi-store access isolation.

### 23.4 Responsive and Accessibility Testing

- Mobile, tablet, and desktop layouts.
- Keyboard navigation.
- Focus states.
- Screen-reader labels for major forms and dialogs.
- Reduced-motion mode.
- Touch equivalent for hover interactions.

## 24. Deployment and Handover

The delivery should include:

- Production frontend deployment.
- Production Node.js API deployment.
- PostgreSQL database configuration.
- Environment-variable documentation.
- Database migration and seed instructions.
- SMS configuration instructions.
- Business Central configuration instructions.
- Excel template documentation.
- Admin and Coordinator walkthrough.
- Backup configuration.
- Technical handover documentation.

## 25. Project Phases

### Phase 1 - Core Ordering and Store Operations

- UI/UX design and approval.
- Customer registration and authentication.
- Store selection.
- Product catalogue and product configuration.
- Cart and order placement.
- Coordinator dashboard.
- Butcher management.
- Order assignment and status workflow.
- Cancellation workflow.
- Pickup scheduling.
- Business Central pricing integration.
- SMS notifications.
- Manual order completion.

### Phase 2 - Head Office and Multi-Store Configuration

- Head Office Admin interface.
- Store creation and management.
- Coordinator creation and assignment.
- Master SKU management.
- Excel bulk upload.
- Store-specific availability.
- Basic KPI dashboard.
- Final testing, deployment, and handover.

The phases are for internal delivery planning. The complete approved scope is one product delivery.

## 26. Explicit Exclusions

- CCL POS integration.
- Packing-slip generation.
- Scale-generated QR or barcode workflows.
- POS payment confirmation.
- POS actual-weight synchronization.
- Automatic POS transaction matching.
- Automatic POS-based completion.
- Sending orders or sales transactions to Business Central.
- Online payment gateway.
- Delivery management.
- Delivery tracking.
- Virtual queue.
- Advanced analytics or business intelligence.
- Automated escalation workflows.
- Grocery or product recommendations.
- Loyalty programme integration.
- Actual cleaning-loss reporting and historical variance analytics.
- Multiple independent ERP or POS integrations.
- Native Android application.
- Native iOS application.
- Additional third-party integrations not approved in scope.
- Three.js.
- GSAP.
- Heavy 3D scenes.

## 27. Future Extension: Independent Shop Owner SaaS Model

This is not part of the current revised scope, but it may be required if Iqbal Foods becomes a platform for independent shop owners.

Additional roles would be:

- Platform Super Admin
- Shop Owner
- Shop Coordinator
- Customer

Additional capabilities would include:

- Shop self-registration.
- Subscription plans.
- Subscription payments.
- Shop-owner dashboard.
- Shop-owner-created Coordinators.
- Tenant isolation (each independent shop sees only its own data).
- Subscription expiry and suspension.
- Shop-specific integrations.
- Platform-level billing and reporting.

This extension should not be silently added to the initial implementation. It should be approved as a separate architecture and product decision.

## 28. Open Decisions Before Development

1. Confirm whether the product is for Iqbal Foods branches only or for independent subscribing shop owners.
2. Confirm the final Head Office Admin permissions.
3. Confirm whether Coordinators can be assigned to more than one store.
4. Confirm whether Butchers require login accounts.
5. Approve the final KPI list.
6. Approve the Excel template and supported columns.
7. Confirm Business Central API access and SKU matching rules.
8. Confirm SMS provider, sender identity, and message templates.
9. Confirm store hours and closing-time rules.
10. Confirm customer cancellation reasons and refund policy, if any.
11. Confirm branding assets and existing website references.
12. Confirm hosting, database, backup, and monitoring providers.
13. Confirm whether the future subscription/Shop Owner model should be included now.

## 29. Acceptance Criteria Summary

The application is ready for handover when:

- A customer can register, verify OTP, select a store, configure a product, and place an order.
- Prices are retrieved from Business Central and saved with the order.
- Store availability is correctly applied.
- A Coordinator can manage only authorized store data.
- A Coordinator can assign, prepare, delay, cancel, and complete orders.
- Head Office Admin can manage stores, Coordinators, products, and Excel imports.
- Pickup windows follow the same-day rules.
- SMS notifications are sent for approved events.
- Store data remains isolated from other stores.
- Dashboard KPIs display agreed operational numbers.
- The interface works on mobile, tablet, and desktop.
- Hover and scroll interactions have keyboard, touch, and reduced-motion equivalents.
- Excluded POS and payment functionality is not represented as completed functionality.
