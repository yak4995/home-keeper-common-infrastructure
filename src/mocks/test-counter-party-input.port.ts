import {
  CounterPartyInputPort,
  ICounterParty,
  ListResponse,
} from '@yak4995/home-keeper-core';

import { counterPartyFixture } from '../fixtures';

export class TestCounterPartyInputPort implements CounterPartyInputPort {
  public async listCounterParties(): Promise<ListResponse<ICounterParty>> {
    return {
      items: [counterPartyFixture],
      count: 1,
    };
  }

  public async getCounterPartyDetails(): Promise<ICounterParty> {
    return counterPartyFixture;
  }

  public async matchCounterParty(): Promise<{
    counterParty: ICounterParty | null;
  }> {
    return {
      counterParty: counterPartyFixture,
    };
  }

  public async createCounterParty(): Promise<ICounterParty> {
    return counterPartyFixture;
  }

  public async updateCounterParty(): Promise<ICounterParty> {
    return counterPartyFixture;
  }

  public async deleteCounterParty(): Promise<ICounterParty> {
    return counterPartyFixture;
  }

  public async batchDeleteCounterParties(): Promise<
    ListResponse<ICounterParty>
  > {
    return {
      items: [counterPartyFixture],
      count: 1,
    };
  }

  public async restoreCounterParties(): Promise<void> {}
}
