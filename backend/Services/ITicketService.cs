using TicketSystem.Api.DTOs;
using TicketSystem.Api.Enums;

namespace TicketSystem.Api.Services;

public interface ITicketService
{
    Task<TicketResponseDto> CreateTicketAsync(
        CreateTicketDto dto);

    Task<List<TicketResponseDto>> GetTicketsAsync(
        TicketStatus? status = null,
        TicketPriority? priority = null);

    Task<TicketResponseDto?> UpdateTicketStatusAsync(
        int id,
        UpdateTicketStatusDto dto);

    Task<bool> DeleteTicketAsync(int id);
}