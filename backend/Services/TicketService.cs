using Microsoft.EntityFrameworkCore;
using TicketSystem.Api.Data;
using TicketSystem.Api.DTOs;
using TicketSystem.Api.Enums;
using TicketSystem.Api.Models;

namespace TicketSystem.Api.Services;

public class TicketService : ITicketService
{
    private readonly AppDbContext _context;

    public TicketService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<TicketResponseDto> CreateTicketAsync(
        CreateTicketDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Title))
        {
            throw new ArgumentException("Title is required.");
        }

        if (string.IsNullOrWhiteSpace(dto.Description))
        {
            throw new ArgumentException("Description is required.");
        }

        if (dto.Priority is not TicketPriority priority ||
            !Enum.IsDefined(priority))
        {
            throw new ArgumentException("Invalid priority.");
        }

        var ticket = new Ticket
        {
            Title = dto.Title.Trim(),
            Description = dto.Description.Trim(),
            Priority = priority,
            Status = TicketStatus.Open,
            CreatedAt = DateTime.UtcNow
        };

        _context.Tickets.Add(ticket);

        await _context.SaveChangesAsync();

        return MapToResponseDto(ticket);
    }

    public async Task<List<TicketResponseDto>> GetTicketsAsync(
        TicketStatus? status = null,
        TicketPriority? priority = null)
    {
        if (status.HasValue && !Enum.IsDefined(status.Value))
        {
            throw new ArgumentException("Invalid status.");
        }

        if (priority.HasValue && !Enum.IsDefined(priority.Value))
        {
            throw new ArgumentException("Invalid priority.");
        }

        var query = _context.Tickets.AsNoTracking();

        if (status.HasValue)
        {
            query = query.Where(
                ticket => ticket.Status == status.Value);
        }

        if (priority.HasValue)
        {
            query = query.Where(
                ticket => ticket.Priority == priority.Value);
        }

        var tickets = await query
            .OrderByDescending(ticket => ticket.CreatedAt)
            .ThenByDescending(ticket => ticket.Id)
            .ToListAsync();

        return tickets.Select(MapToResponseDto).ToList();
    }

    public async Task<TicketResponseDto?> UpdateTicketStatusAsync(
        int id,
        UpdateTicketStatusDto dto)
    {
        if (dto.Status is not TicketStatus status ||
            !Enum.IsDefined(status))
        {
            throw new ArgumentException("Invalid status.");
        }

        var ticket = await _context.Tickets.FindAsync(id);

        if (ticket is null)
        {
            return null;
        }

        ticket.Status = status;

        await _context.SaveChangesAsync();

        return MapToResponseDto(ticket);
    }

    public async Task<bool> DeleteTicketAsync(int id)
    {
        var ticket = await _context.Tickets.FindAsync(id);

        if (ticket is null)
        {
            return false;
        }

        _context.Tickets.Remove(ticket);

        await _context.SaveChangesAsync();

        return true;
    }

    private static TicketResponseDto MapToResponseDto(
        Ticket ticket)
    {
        return new TicketResponseDto
        {
            Id = ticket.Id,
            Title = ticket.Title,
            Description = ticket.Description,
            Priority = ticket.Priority,
            Status = ticket.Status,
            CreatedAt = ticket.CreatedAt
        };
    }
}