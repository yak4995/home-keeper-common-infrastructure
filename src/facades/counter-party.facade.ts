import { Injectable } from '@nestjs/common';
import {
  CounterPartyInputPort,
  FilterCriteria,
  ICounterParty,
  ICounterPartyDto,
  ICounterPartyMatchDto,
  IIdentificationDto,
  IListDto,
  IProjectionDto,
  ListResponse,
  SystemOpts,
} from '@yak4995/home-keeper-core';

import { HomeKeeperServiceGateway } from '../gateways/home-keeper-service.gateway';

@Injectable()
export class CounterPartyFacade implements CounterPartyInputPort {
  constructor(private readonly busGateway: HomeKeeperServiceGateway) {}

  public listCounterParties(
    payload: IListDto<ICounterParty>,
    { trace }: SystemOpts,
  ): Promise<ListResponse<ICounterParty>> {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      ListResponse<ICounterParty>
    >('counter-party.list', { ...payload, trace }, 1000);
  }

  public getCounterPartyDetails(
    payload: IIdentificationDto & IProjectionDto<ICounterParty>,
    { trace }: SystemOpts,
  ): Promise<ICounterParty> {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      ICounterParty
    >('counter-party.findOneById', { ...payload, trace }, 1000);
  }

  public matchCounterParty(
    payload: ICounterPartyMatchDto,
    { trace }: SystemOpts,
  ): Promise<{ counterParty: ICounterParty | null }> {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      { counterParty: ICounterParty | null }
    >('counter-party.match', { ...payload, trace }, 1000);
  }

  public createCounterParty(
    payload: ICounterPartyDto,
    { trace }: SystemOpts,
  ): Promise<ICounterParty> {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      ICounterParty
    >('counter-party.create', { ...payload, trace }, 1000);
  }

  public updateCounterParty(
    payload: IIdentificationDto & ICounterPartyDto,
    { trace }: SystemOpts,
  ): Promise<ICounterParty> {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      ICounterParty
    >('counter-party.update', { ...payload, trace }, 30_000);
  }

  public deleteCounterParty(
    payload: IIdentificationDto,
    { trace }: SystemOpts,
  ): Promise<ICounterParty> {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      ICounterParty
    >('counter-party.delete', { ...payload, trace }, 30_000);
  }

  public batchDeleteCounterParties(
    payload: FilterCriteria<ICounterParty>,
    { trace }: SystemOpts,
  ): Promise<ListResponse<ICounterParty>> {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      ListResponse<ICounterParty>
    >('counter-party.batch-delete', { ...payload, trace }, 30_000);
  }

  public async restoreCounterParties(
    payload: { counterParties: ICounterParty[] },
    { trace }: SystemOpts,
  ): Promise<void> {
    await this.busGateway.callServiceThroughtBus(
      'counter-party.restore',
      { ...payload, trace },
      30_000,
    );
  }
}
