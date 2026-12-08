import {
  Bank,
  HouseholdInvitationStatusEnum,
  HouseholdRole,
  IAccount,
  IBudget,
  IBudgetItem,
  IBudgetCategory,
  ICounterParty,
  IHousehold,
  IHouseholdInvitation,
  ITransaction,
  ITransactionCategory,
  TransactionDirection,
  TransactionType,
  UserRole,
} from '@yak4995/home-keeper-core';

export const currencyFixture = {
  id: 'curr-id',
  createdAt: new Date(0),
  updatedAt: new Date(0),
  name: 'test',
  code: 'test',
};

export const languageFixture = {
  id: 'lang-id',
  createdAt: new Date(0),
  updatedAt: new Date(0),
  name: 'test',
  code: 'test',
};

export const timezoneFixture = {
  id: 'tz-id',
  createdAt: new Date(0),
  updatedAt: new Date(0),
  name: 'test',
  shift: 'test',
};

export const userFixture = {
  id: 'user-id',
  createdAt: new Date(0),
  updatedAt: new Date(0),
  email: 'yak4995@gmail.com',
  name: 'Yurii Kryvokhyzha',
  profileImageUrl: 'https://avatars.githubusercontent.com/u/11019274?s=40&v=4',
  roles: [
    UserRole.USER,
    UserRole.USERS_ADMIN,
    UserRole.SYSTEM_ADMIN,
    UserRole.CATEGORIES_ADMIN,
    UserRole.MANAGER_ADMIN,
  ],
  timezoneId: currencyFixture.id,
  languageId: languageFixture.id,
  defaultCurrencyId: currencyFixture.id,
  defaultCurrency: currencyFixture,
  lang: languageFixture,
  timezone: timezoneFixture,
  households: [{ id: 'household-id' } as IHousehold],
  invitations: [
    {
      household: { id: 'household-id' },
      user: { id: 'some-id' },
    } as IHouseholdInvitation,
  ],
};

export const householdFixture = {
  id: 'household-id',
  createdAt: new Date(0),
  updatedAt: new Date(0),
  name: 'test',
  isOwn: false,
  invitationLinks: [],
  members: [userFixture],
  invitations: [
    { id: 'default-invitation-id' },
    { id: 'invitation-id' },
  ] as IHouseholdInvitation[],
  accounts: [{ id: 'default-account-id' }, { id: 'account-id' }] as IAccount[],
  budgets: [],
  transactionCategories: [],
};

export const householdInvitationFixture = {
  id: 'invitation-id',
  createdAt: new Date(0),
  updatedAt: new Date(0),
  household: householdFixture,
  user: userFixture,
  status: HouseholdInvitationStatusEnum.PENDING,
  role: HouseholdRole.MEMBER,
};

export const accountFixture = {
  id: 'account-id',
  createdAt: new Date(0),
  updatedAt: new Date(0),
  name: 'test',
  currency: currencyFixture,
  initialBalance: 0,
  balanceStartOn: new Date('2024-01-01'),
  owner: householdFixture,
  cardNumber: undefined,
  bank: Bank.CASH,

  budgets: [],
};

export const systemTransactionCategoriesFixture = [
  {
    id: 'income-category-id',
    createdAt: new Date(0),
    updatedAt: new Date(0),
    name: 'Income',
    type: TransactionType.INCOME,
    parent: null,
    owner: null,
  },
  {
    id: 'expenses-category-id',
    createdAt: new Date(0),
    updatedAt: new Date(0),
    name: 'Expenses',
    type: TransactionType.OUTCOME,
    parent: null,
    owner: null,
  },
  {
    id: 'transfers-category-id',
    createdAt: new Date(0),
    updatedAt: new Date(0),
    name: 'Transfers',
    type: TransactionType.TRANSFER,
    parent: null,
    owner: null,
  },
] satisfies ITransactionCategory[];

export const transactionCategoryFixture = {
  id: 'transaction-category-id',
  createdAt: new Date(0),
  updatedAt: new Date(0),
  name: 'Test',
  type: TransactionType.OUTCOME,
  parent: systemTransactionCategoriesFixture[1],
  owner: householdFixture,
} satisfies IBudgetCategory;

export const counterPartyFixture: ICounterParty = {
  id: 'counter-party-id',
  createdAt: new Date(0),
  updatedAt: new Date(0),
  name: 'Test counterparty',
  household: householdFixture,
  descriptionRules: ['test shop'],
  transactionCategory: transactionCategoryFixture,
};

export const transactionFixture = {
  id: 'transaction-category-id',
  createdAt: new Date(0),
  updatedAt: new Date(0),
  date: new Date(0),
  amount: 100,
  direction: TransactionDirection.DEBIT,
  transferId: null,
  currency: currencyFixture,
  account: accountFixture,
  transactionCategory: transactionCategoryFixture,
  description: 'test',
} satisfies ITransaction;

export const transferTransactionsFixture: [ITransaction, ITransaction] = [
  {
    ...transactionFixture,
    id: 'transfer-debit-id',
    date: new Date('2026-01-01'),
    transferId: 'transfer-id',
    direction: TransactionDirection.DEBIT,
    transactionCategory: systemTransactionCategoriesFixture[2],
  },
  {
    ...transactionFixture,
    id: 'transfer-credit-id',
    date: new Date('2026-01-01'),
    transferId: 'transfer-id',
    direction: TransactionDirection.CREDIT,
    account: { ...accountFixture, id: 'transfer-destination-account-id' },
    transactionCategory: systemTransactionCategoriesFixture[2],
  },
];

export const budgetFixture: IBudget = {
  id: 'budget-id',
  createdAt: new Date(0),
  updatedAt: new Date(0),
  startDate: new Date(0),
  endDate: new Date(0),
  owner: householdFixture,
  currency: currencyFixture,
  items: [],
};

export const budgetItemFixture: IBudgetItem = {
  id: 'budget-item-id',
  createdAt: new Date(0),
  updatedAt: new Date(0),
  budget: budgetFixture,
  category: transactionCategoryFixture,
  dedicatedSum: 100_00,
};
