using Microsoft.AspNetCore.Mvc;
using TicketSystem.Api.DTOs;
using TicketSystem.Api.Enums;
using TicketSystem.Api.Services;

namespace TicketSystem.Api.Controllers;

[ApiController]
[Route("api/tickets")]
public class TicketsController : ControllerBase
{
    private readonly ITicketService _ticketService;

    public TicketsController(ITicketService ticketService)
    {
        _ticketService = ticketService;
    }

    [HttpPost]
    [ProducesResponseType(typeof(TicketResponseDto), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<TicketResponseDto>> CreateTicket(
        [FromBody] CreateTicketDto dto)
    {
        var ticket = await _ticketService.CreateTicketAsync(dto);

        return StatusCode(StatusCodes.Status201Created, ticket);
    }

    [HttpGet]
    [ProducesResponseType(typeof(List<TicketResponseDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<List<TicketResponseDto>>> GetTickets(
        [FromQuery] TicketStatus? status = null,
        [FromQuery] TicketPriority? priority = null)
    {
        if (status.HasValue && !Enum.IsDefined(status.Value))
        {
            ModelState.AddModelError("status", "Invalid status.");
        }

        if (priority.HasValue && !Enum.IsDefined(priority.Value))
        {
            ModelState.AddModelError("priority", "Invalid priority.");
        }

        if (!ModelState.IsValid)
        {
            return ValidationProblem(ModelState);
        }

        var tickets = await _ticketService.GetTicketsAsync(
            status, priority);

        return Ok(tickets);
    }

    [HttpPatch("{id:int}/status")]
    [ProducesResponseType(typeof(TicketResponseDto), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TicketResponseDto>> UpdateTicketStatus(
        int id,
        [FromBody] UpdateTicketStatusDto dto)
    {
        if (id <= 0)
        {
            ModelState.AddModelError("id", "Invalid ticket ID.");
            return ValidationProblem(ModelState);
        }

        var ticket = await _ticketService.UpdateTicketStatusAsync(id, dto);

        if (ticket is null)
        {
            return Problem(
                statusCode: StatusCodes.Status404NotFound,
                title: "Not Found",
                detail: "Ticket not found.");
        }

        return Ok(ticket);
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> DeleteTicket(int id)
    {
        if (id <= 0)
        {
            ModelState.AddModelError("id", "Invalid ticket ID.");
            return ValidationProblem(ModelState);
        }

        var deleted = await _ticketService.DeleteTicketAsync(id);

        if (!deleted)
        {
            return Problem(
                statusCode: StatusCodes.Status404NotFound,
                title: "Not Found",
                detail: "Ticket not found.");
        }

        return NoContent();
    }
}