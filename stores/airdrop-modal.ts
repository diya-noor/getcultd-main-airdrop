import { create } from "zustand";

interface AirdropModalState {
  isOpen: boolean;
  campaignId?: string;
  campaignName?: string;
  setIsOpen: (isOpen: boolean) => void;
  setCampaignId: (campaignId?: string) => void;
  setCampaignName: (campaignName?: string) => void;
  openAsLogin: () => void;
  openWithCampaign: (campaignId: string, campaignName: string) => void;
}

export const useAirdropModalStore = create<AirdropModalState>((set) => ({
  isOpen: false,
  campaignId: undefined,
  campaignName: undefined,
  setIsOpen: (isOpen) => set({ isOpen }),
  setCampaignId: (campaignId) => set({ campaignId }),
  setCampaignName: (campaignName) => set({ campaignName }),
  openAsLogin: () =>
    set({ isOpen: true, campaignId: undefined, campaignName: undefined }),
  openWithCampaign: (campaignId, campaignName) =>
    set({ isOpen: true, campaignId, campaignName }),
}));
