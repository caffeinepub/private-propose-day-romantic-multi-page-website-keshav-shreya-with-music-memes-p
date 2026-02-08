import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Response } from '../backend';
import type { Principal } from '@dfinity/principal';

export function useSubmitResponse() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (message: string) => {
      if (!actor) throw new Error('Actor not available');
      await actor.submitResponse(message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['responses'] });
    },
  });
}

export function useListResponses() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Array<[Principal, Response]>>({
    queryKey: ['responses'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return await actor.listResponses();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}

export function useCountResponses() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['responses-count'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return await actor.countResponses();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}
