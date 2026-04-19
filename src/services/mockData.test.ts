import { describe, it, expect } from 'vitest';
import { dataService, mockEvents, mockGuests, mockCredentials, mockAutomations } from './mockData';

describe('dataService', () => {
  describe('getEvents', () => {
    it('should return mock events', async () => {
      const events = await dataService.getEvents();
      expect(events).toEqual(mockEvents);
    });
  });

  describe('getGuests', () => {
    it('should return mock guests', async () => {
      const guests = await dataService.getGuests();
      expect(guests).toEqual(mockGuests);
    });
  });

  describe('getCredentials', () => {
    it('should return mock credentials', async () => {
      const credentials = await dataService.getCredentials();
      expect(credentials).toEqual(mockCredentials);
    });
  });

  describe('getAutomations', () => {
    it('should return mock automations', async () => {
      const automations = await dataService.getAutomations();
      expect(automations).toEqual(mockAutomations);
    });
  });
});
