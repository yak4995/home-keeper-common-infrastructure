import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

import { ICacheService } from '@yak4995/home-keeper-core';

import { BusGateway } from './bus.gateway';

@Injectable()
export class HomeKeeperServiceGateway extends BusGateway {
  constructor(
    @Inject('ICacheService')
    fallbackProvider: ICacheService,
    @Inject('NOTIFICATION')
    private notificationClient: ClientProxy,
    @Inject('SYSTEM_MANAGEMENT')
    private systemManagementClient: ClientProxy,
    @Inject('USERS')
    private usersClient: ClientProxy,
    @Inject('HOUSEHOLDS')
    private householdClient: ClientProxy,
    @Inject('ACCOUNTS')
    private accountsClient: ClientProxy,
    @Inject('TRANSACTION_CATEGORIES')
    private transactionCategoryClient: ClientProxy,
    @Inject('COUNTER_PARTIES')
    private counterPartyClient: ClientProxy,
    @Inject('BUDGETS')
    private budgetClient: ClientProxy,
    @Inject('INTEGRATION')
    private integrationClient: ClientProxy,
    @Inject('TRANSACTIONS')
    private transactionsClient: ClientProxy,
    @Inject('REPORTS')
    private reportsClient: ClientProxy,
  ) {
    super(fallbackProvider);
  }
}
