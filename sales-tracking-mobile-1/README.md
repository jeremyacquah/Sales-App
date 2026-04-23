# Sales Tracking Mobile

This project is a sales tracking mobile application built with React Native and Expo. It utilizes React Navigation for seamless navigation between different screens and sections of the app. The application is designed to help users track sales performance, manage leads, and configure settings.

## Project Structure

```
sales-tracking-mobile
├── App.tsx                  # Main entry point of the application
├── app.json                 # Expo app configuration
├── package.json             # Project dependencies
├── tsconfig.json            # TypeScript configuration
├── babel.config.js          # Babel configuration
├── README.md                # Project documentation
└── src
    ├── navigation           # Navigation setup files
    │   ├── RootNavigator.tsx
    │   ├── MainStack.tsx
    │   └── BottomTabs.tsx
    ├── screens              # Screen components
    │   ├── HomeScreen.tsx
    │   ├── LeadsScreen.tsx
    │   ├── SalesScreen.tsx
    │   └── SettingsScreen.tsx
    ├── components           # Reusable components
    │   ├── Header.tsx
    │   ├── RevenueCard.tsx
    │   ├── SaleList.tsx
    │   └── SaleItem.tsx
    ├── api                  # API client for fetching sales data
    │   └── salesClient.ts
    ├── storage              # Local storage management
    │   ├── asyncStorage.ts
    │   └── sqlite.ts
    ├── hooks                # Custom hooks
    │   └── useSales.ts
    ├── types                # TypeScript types and interfaces
    │   └── index.ts
    └── utils                # Utility functions
        └── format.ts
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd sales-tracking-mobile
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

## Usage

- Launch the app on your mobile device or emulator.
- Navigate through the app using the bottom tab navigation.
- View sales data, manage leads, and adjust settings as needed.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.