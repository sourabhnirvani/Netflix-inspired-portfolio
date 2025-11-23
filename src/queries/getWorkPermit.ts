import { WorkPermit } from '../types';

export async function getWorkPermit(): Promise<WorkPermit> {
  return {
    visaStatus: "Citizen",
    expiryDate: new Date("2099-12-31"),
    summary: "Indian Citizen",
    additionalInfo: "No work permit required for India."
  };
}
