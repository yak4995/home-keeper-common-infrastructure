import { Injectable } from '@nestjs/common';

import {
  ID,
  ReportDefinition,
  ReportDefinitionDto,
  ReportInputPort,
  RestoreReportSubscriptionsDto,
  SystemOpts,
} from '@yak4995/home-keeper-core';

import { HomeKeeperServiceGateway } from '../gateways/home-keeper-service.gateway';

@Injectable()
export class ReportsFacade implements ReportInputPort {
  constructor(private readonly busGateway: HomeKeeperServiceGateway) {}

  public subscribe(
    payload: ReportDefinitionDto,
    { trace }: SystemOpts,
  ): Promise<ReportDefinition> {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      ReportDefinition
    >('reports.subscribe', { ...payload, trace }, 1000);
  }

  public unsubscribe(
    payload: { userId: ID; id: ID },
    { trace }: SystemOpts,
  ): Promise<{ id: ID }> {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      { id: ID }
    >('reports.unsubscribe', { ...payload, trace }, 1000);
  }

  public getSubscriptions(
    payload: { userId: ID },
    { trace }: SystemOpts,
  ): Promise<ReportDefinition[]> {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      ReportDefinition[]
    >('reports.getSubscriptions', { ...payload, trace }, 1000);
  }

  public async restoreSubscriptions(
    payload: RestoreReportSubscriptionsDto,
    { trace }: SystemOpts,
  ): Promise<void> {
    await this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      void
    >('reports.restoreSubscriptions', { ...payload, trace }, 30_000);
  }

  public sendReport(
    payload: ReportDefinitionDto,
    { trace }: SystemOpts,
  ): Promise<{ result: boolean }> {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      { result: boolean }
    >('reports.sendReport', { ...payload, trace }, 30_000);
  }
}
