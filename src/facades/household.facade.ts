import { Injectable } from '@nestjs/common';

import {
  HouseholdInputPort,
  ID,
  IHousehold,
  IHouseholdDto,
  IHouseholdInvitation,
  IHouseholdInvitationDto,
  IIdentificationDto,
  IProjectionDto,
  SystemOpts,
} from '@yak4995/home-keeper-core';

import { HomeKeeperServiceGateway } from '../gateways/home-keeper-service.gateway';

@Injectable()
export class HouseholdFacade implements HouseholdInputPort {
  constructor(private readonly busGateway: HomeKeeperServiceGateway) {}

  public async getSentInvitations(
    payload: IIdentificationDto,
    { trace }: SystemOpts,
  ) {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHouseholdInvitation[]
    >(
      'household.getSentInvitations',
      { ...payload, trace },
      1000,
      `getSentInvitations_${payload.id}`,
    );
  }

  public async createInvitation(
    payload: { userId: ID } & IHouseholdInvitationDto,
    { trace, isSystemCall }: SystemOpts,
  ) {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHouseholdInvitation
    >('household.createInvitation', { ...payload, trace, isSystemCall }, 1000);
  }

  public async updateInvitation(
    payload: IHouseholdInvitationDto & IIdentificationDto,
    { trace }: SystemOpts,
  ) {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHouseholdInvitation
    >('household.updateInvitation', { ...payload, trace }, 1000);
  }

  public async deleteInvitation(
    payload: IIdentificationDto,
    { trace }: SystemOpts,
  ) {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHouseholdInvitation
    >('household.deleteInvitation', { ...payload, trace }, 1000);
  }

  public async getUserHouseholds(
    payload: { memberId: ID } & IProjectionDto<IHousehold>,
    { trace }: SystemOpts,
  ) {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHousehold[]
    >(
      'household.getUserHouseholds',
      { ...payload, trace },
      1000,
      `getUserHouseholds_${payload.memberId}`,
    );
  }

  public async getHousehold(
    payload: IIdentificationDto & IProjectionDto<IHousehold>,
    { trace }: SystemOpts,
  ) {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHousehold
    >(
      'household.getHousehold',
      { ...payload, trace },
      1000,
      `getHousehold_${payload.id}`,
    );
  }

  public async createHousehold(
    payload: { memberId: ID } & IHouseholdDto,
    { trace, isSystemCall }: SystemOpts,
  ) {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHousehold
    >('household.createHousehold', { ...payload, trace, isSystemCall }, 1000);
  }

  public async updateHousehold(
    payload: IHouseholdDto & IIdentificationDto,
    { trace }: SystemOpts,
  ) {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHousehold
    >('household.updateHousehold', { ...payload, trace }, 1000);
  }

  public async leave(payload: IIdentificationDto, { trace }: SystemOpts) {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      { result: boolean }
    >('household.leave', { ...payload, trace }, 1000);
  }

  public async getInvitations(payload: { userId: ID }, { trace }: SystemOpts) {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHouseholdInvitation[]
    >(
      'household.getInvitations',
      { ...payload, trace },
      1000,
      `getInvitations_${payload.userId}`,
    );
  }

  public async accept(payload: IIdentificationDto, { trace }: SystemOpts) {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHouseholdInvitation
    >('household.accept', { ...payload, trace }, 1000);
  }

  public async reject(payload: IIdentificationDto, { trace }: SystemOpts) {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHouseholdInvitation
    >('household.reject', { ...payload, trace }, 1000);
  }

  public async deleteHousehold(
    payload: IIdentificationDto,
    { trace }: SystemOpts,
  ) {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHousehold
    >('household.deleteHousehold', { ...payload, trace }, 1000);
  }

  getHouseholdsByIds(
    payload: { ids: ID[] } & IProjectionDto<IHousehold>,
    { trace }: SystemOpts,
  ): Promise<IHousehold[]> {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHousehold[]
    >('household.getHouseholdsByIds', { ...payload, trace }, 1000);
  }

  getInvitationsByUserIds(
    payload: { userIds: ID[] } & IProjectionDto<IHouseholdInvitation>,
    { trace }: SystemOpts,
  ): Promise<IHouseholdInvitation[]> {
    return this.busGateway.callServiceThroughtBus<
      typeof payload & SystemOpts,
      IHouseholdInvitation[]
    >('household.getInvitationsByUserIds', { ...payload, trace }, 1000);
  }

  public async syncState(
    payload: { userIds: ID[] },
    { trace }: SystemOpts,
  ): Promise<{ success: boolean }> {
    const { result } = (await this.busGateway.notifyServiceThroughtBus<
      typeof payload & SystemOpts
    >('household.sync-state', { ...payload, trace })) as { result: boolean };

    return { success: result };
  }

  public async restoreInvitations(
    payload: { invitations: IHouseholdInvitation[] },
    { trace }: SystemOpts,
  ): Promise<void> {
    await this.busGateway.callServiceThroughtBus(
      'household.restore-invitations',
      { ...payload, trace },
      30_000,
    );
  }
}
