import Text "mo:core/Text";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile System (required by instructions)
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    userProfiles.add(caller, profile);
  };

  // Response System
  public type Response = {
    message : Text;
    submitter : Principal;
  };

  let responses = Map.empty<Principal, Response>();

  public shared ({ caller }) func submitResponse(message : Text) : async () {
    let response : Response = {
      message;
      submitter = caller;
    };
    responses.add(caller, response);
  };

  // All response viewing endpoints are now PUBLIC (no authorization checks):
  public query func getResponse(submitter : Principal) : async ?Response {
    responses.get(submitter);
  };

  public query func listResponses() : async [(Principal, Response)] {
    Array.fromIter(responses.entries());
  };

  public query func countResponses() : async Nat {
    responses.size();
  };
};
