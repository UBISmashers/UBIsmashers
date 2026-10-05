import express from "express";
import { authenticate, authorize } from "../middleware/auth.js";
import {
  addAdminTournamentExpense,
  addAdminTournamentIncome,
  addTournamentTeam,
  createTournamentCustomMatch,
  createAdminTournament,
  declareTournamentChampion,
  deleteAdminTournament,
  generateTournamentBracket,
  generateTournamentGroups,
  generateTournamentSchedule,
  getAdminTournament,
  getAdminTournaments,
  getTournamentConfig,
  removeTournamentTeam,
  renameAdminTournamentGroup,
  reviewAdminTournamentRegistration,
  updateAdminTournament,
  updateTournamentConfig,
  updateAdminTournamentTeam,
  updateAdminTournamentTeamRegistry,
  updateAdminTournamentExpense,
  updateAdminTournamentGroupLock,
  updateAdminTournamentGroupTeams,
  updateAdminTournamentIncome,
  updateTournamentMatchDetails,
  updateTournamentPlayoffTeams,
  updateTournamentMatchScore,
} from "../controllers/tournamentController.js";

const router = express.Router();

router.use(authenticate, authorize("admin", "organiser"));

router.get("/config", getTournamentConfig);
router.patch("/config", updateTournamentConfig);

router.get("/", getAdminTournaments);
router.post("/", createAdminTournament);
router.get("/:id", getAdminTournament);
router.put("/:id", updateAdminTournament);
router.delete("/:id", deleteAdminTournament);
router.post("/:id/teams", addTournamentTeam);
router.patch("/:id/teams/:teamId", updateAdminTournamentTeam);
router.delete("/:id/teams/:teamId", removeTournamentTeam);
router.patch("/:id/team-registry/:registryId", updateAdminTournamentTeamRegistry);
router.post("/:id/finance/expenses", addAdminTournamentExpense);
router.post("/:id/finance/incomes", addAdminTournamentIncome);
router.patch("/:id/finance/expenses/:expenseId", updateAdminTournamentExpense);
router.patch("/:id/finance/incomes/:incomeId", updateAdminTournamentIncome);
router.patch("/:id/registrations/:registrationId/review", reviewAdminTournamentRegistration);
router.post("/:id/groups/generate", generateTournamentGroups);
router.patch("/:id/groups/:groupId", renameAdminTournamentGroup);
router.patch("/:id/groups/:groupId/teams", updateAdminTournamentGroupTeams);
router.patch("/:id/groups/:groupId/lock", updateAdminTournamentGroupLock);
router.post("/:id/generate-bracket", generateTournamentBracket);
router.post("/:id/generate-schedule", generateTournamentSchedule);
router.patch("/:id/matches/:matchId", updateTournamentMatchScore);
router.patch("/:id/matches/:matchId/details", updateTournamentMatchDetails);
router.patch("/:id/matches/:matchId/playoff-teams", updateTournamentPlayoffTeams);
router.post("/:id/matches/custom", createTournamentCustomMatch);
router.post("/:id/declare-winner", declareTournamentChampion);

export default router;
